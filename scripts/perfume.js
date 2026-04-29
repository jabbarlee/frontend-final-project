document.addEventListener("DOMContentLoaded", async () => {
  const sessionBadge = document.getElementById("sessionBadge");
  const selectionList = document.getElementById("selectionList");
  const featuredPerfume = document.getElementById("featuredPerfume");
  const recommendationList = document.getElementById("recommendationList");

  const storage = window.MixMistScentStorage;
  const sessionId = new URLSearchParams(window.location.search).get(
    "sessionId",
  );
  const session = sessionId && storage ? storage.getSession(sessionId) : null;

  const labelMap = {
    baseNotes: "Base notes",
    heartNotes: "Heart notes",
    topNotes: "Top notes",
    environment: "Environment",
    occasion: "Occasion",
  };

  // Map user selection values to arrays of possible matching tokens present in
  // perfume notes. This keeps the matcher extremely simple but more forgiving
  // than exact string equality.
  const synonyms = {
    vanilla: ["vanilla", "vanilla bean"],
    amber: ["amber"],
    musk: ["musk"],
    floral: ["floral", "jasmine", "rose", "neroli", "orange blossom"],
    spicy: ["spice", "spicy", "cardamom", "pink pepper", "saffron"],
    herbal: ["herb", "herbal", "sage", "thyme", "mint"],
    citrus: ["citrus", "bergamot", "lemon", "mandarin", "grapefruit"],
    fresh: ["fresh", "aquatic", "sea", "ozone"],
    green: ["green", "leaf", "violet leaf", "herbal"],
    summer: ["summer"],
    winter: ["winter"],
    fall: ["fall", "autumn"],
    spring: ["spring"],
    "date-night": ["date", "night", "evening"],
    gym: ["gym", "sport", "active"],
    casual: ["casual", "everyday", "office"],
    other: ["other"],
  };

  const valueMap = {
    vanilla: "Vanilla",
    amber: "Amber",
    musk: "Musk",
    floral: "Floral",
    spicy: "Spicy",
    herbal: "Herbal",
    citrus: "Citrus",
    fresh: "Fresh",
    green: "Green",
    summer: "Summer",
    winter: "Winter",
    fall: "Fall",
    spring: "Spring",
    "date-night": "Date Night",
    gym: "Gym",
    casual: "Casual",
    other: "Other",
  };

  function formatValue(value) {
    return valueMap[value] || value || "Not selected";
  }

  function formatList(values) {
    return Array.isArray(values) ? values.map(formatValue).join(", ") : "";
  }

  async function loadCatalogue() {
    try {
      const response = await fetch("../scripts/perfumes.json", {
        cache: "no-store",
      });
      if (!response.ok)
        throw new Error("perfumes.json returned " + response.status);
      return await response.json();
    } catch (err) {
      // Fallback embedded catalogue to ensure the page still works when
      // file:// fetching fails or there's a transient load error.
      console.warn(
        "Failed to fetch perfumes.json — using embedded fallback:",
        err.message,
      );
      return EMBEDDED_CATALOGUE;
    }
  }

  // Embedded minimal catalogue fallback — kept small so you can populate
  // `perfumes.json` later. This prevents "Load failed" states when running
  // the site locally without a server.
  const EMBEDDED_CATALOGUE = [
    {
      id: "fm-001",
      name: "Blue Horizon",
      house: "Designer",
      brand: "Maison Atelier",
      link: "https://example.com/perfumes/blue-horizon",
      concentration: "Eau de Parfum",
      description:
        "A bright, polished citrus-woods composition built for clean daytime wear.",
      notes: {
        top: ["bergamot", "grapefruit"],
        heart: ["neroli"],
        base: ["cedarwood", "musk"],
        key: ["fresh"],
      },
      bestFor: {
        seasons: ["summer", "spring"],
        occasions: ["casual"],
        environments: ["summer"],
      },
    },
    {
      id: "fm-002",
      name: "Velvet Ember",
      house: "Niche",
      brand: "Atelier Nocturne",
      link: "https://example.com/perfumes/velvet-ember",
      concentration: "Extrait de Parfum",
      description:
        "A sensual amber-floral with a dark, elegant trail and luxurious depth.",
      notes: {
        top: ["bergamot", "saffron"],
        heart: ["rose", "jasmine"],
        base: ["amber", "vanilla"],
        key: ["spicy"],
      },
      bestFor: {
        seasons: ["fall", "winter"],
        occasions: ["date-night"],
        environments: ["winter"],
      },
    },
  ];

  function scorePerfume(perfume, answers) {
    // Very simple scorer: expand the user's selected tokens with synonyms,
    // then count how many perfume notes contain each token. Also add small
    // bonuses for season/occasion/environment.
    const normalize = (s) => String(s || "").toLowerCase();
    const selectedTokens = [];

    ["baseNotes", "heartNotes", "topNotes", "environment", "occasion"].forEach(
      (k) => {
        const v = answers[k];
        if (!v) return;
        const key = String(v);
        const picks = synonyms[key] || [key];
        picks.forEach((p) => selectedTokens.push(normalize(p)));
      },
    );

    const matched = [];
    let score = 0;

    function checkArray(arr, tagWeight = 4) {
      if (!Array.isArray(arr)) return 0;
      let local = 0;
      arr.forEach((note) => {
        const nl = normalize(note);
        selectedTokens.forEach((tok) => {
          if (!tok) return;
          if (nl.includes(tok) || tok.includes(nl)) {
            local += tagWeight;
            matched.push({ note, token: tok });
          }
        });
      });
      return local;
    }

    score += checkArray(perfume.notes?.top, 4);
    score += checkArray(perfume.notes?.heart, 4);
    score += checkArray(perfume.notes?.base, 4);
    score += checkArray(perfume.notes?.key, 1);

    // small bonuses
    const env = normalize(answers.environment);
    if (
      env &&
      Array.isArray(perfume.bestFor?.seasons) &&
      perfume.bestFor.seasons.map(normalize).includes(env)
    ) {
      score += 2;
    }
    if (
      env &&
      Array.isArray(perfume.bestFor?.environments) &&
      perfume.bestFor.environments.map(normalize).includes(env)
    ) {
      score += 1;
    }
    const occ = normalize(answers.occasion);
    if (
      occ &&
      Array.isArray(perfume.bestFor?.occasions) &&
      perfume.bestFor.occasions.map(normalize).includes(occ)
    ) {
      score += 2;
    }

    const reasons = matched.map((m) => `${m.token} → ${m.note}`);
    return { ...perfume, score, reasons };
  }

  function renderSelection(sessionRecord) {
    sessionBadge.textContent = sessionRecord
      ? sessionRecord.id
      : "Session not found";

    if (!sessionRecord) {
      selectionList.innerHTML = `
        <li class="selection-item">
          <span class="selection-item-label">Profile</span>
          <span class="selection-item-value">No saved session was found.</span>
        </li>
      `;
      return;
    }

    const answers = sessionRecord.answers || {};
    const sections = [
      ["Base notes", formatValue(answers.baseNotes)],
      ["Heart notes", formatValue(answers.heartNotes)],
      ["Top notes", formatValue(answers.topNotes)],
      ["Environment", formatValue(answers.environment)],
      ["Occasion", formatValue(answers.occasion)],
    ];

    selectionList.innerHTML = sections
      .map(
        ([label, value]) => `
          <li class="selection-item">
            <span class="selection-item-label">${label}</span>
            <span class="selection-item-value">${value}</span>
          </li>
        `,
      )
      .join("");
  }

  function renderFeatured(perfume) {
    featuredPerfume.innerHTML = `
      <div class="featured-perfume-topline">
        <div>
          <p class="perfume-house">${perfume.house} / ${perfume.brand}</p>
          <h3>${perfume.name}</h3>
        </div>
        <div class="perfume-score">Match score ${perfume.score}</div>
      </div>

      <p class="perfume-description">${perfume.description}</p>

      <div class="note-chips">
        ${perfume.notes.top.map((note) => `<span class="note-chip">Top: ${note}</span>`).join("")}
        ${perfume.notes.heart.map((note) => `<span class="note-chip">Heart: ${note}</span>`).join("")}
        ${perfume.notes.base.map((note) => `<span class="note-chip">Base: ${note}</span>`).join("")}
      </div>

      <div class="perfume-meta-grid">
        <div class="perfume-meta-card">
          <span class="meta-label">Concentration</span>
          <span class="meta-value">${perfume.concentration}</span>
        </div>
        <div class="perfume-meta-card">
          <span class="meta-label">Best seasons</span>
          <span class="meta-value">${formatList(perfume.bestFor?.seasons)}</span>
        </div>
        <div class="perfume-meta-card">
          <span class="meta-label">Best occasions</span>
          <span class="meta-value">${formatList(perfume.bestFor?.occasions)}</span>
        </div>
      </div>

      <a class="perfume-link" href="${perfume.link}" target="_blank" rel="noreferrer">View perfume</a>
    `;
  }

  function renderAlternates(perfumes) {
    recommendationList.innerHTML = perfumes
      .map(
        (perfume) => `
          <article class="recommendation-card">
            <div class="recommendation-card-header">
              <div>
                <div class="recommendation-card-title">${perfume.name}</div>
                <div class="recommendation-card-house">${perfume.house} / ${perfume.brand}</div>
              </div>
              <div class="perfume-score">${perfume.score}</div>
            </div>
            <p class="recommendation-card-copy">${perfume.description}</p>
          </article>
        `,
      )
      .join("");
  }

  try {
    const catalogue = await loadCatalogue();
    const answers = session?.answers || {};
    const ranked = catalogue
      .map((perfume) => scorePerfume(perfume, answers))
      .sort((a, b) => b.score - a.score);

    const [bestMatch, ...alternates] = ranked;

    if (storage && session && bestMatch) {
      storage.saveSession({
        ...session,
        status: "matched",
        selectedPerfumeId: bestMatch.id,
        selectedPerfumeName: bestMatch.name,
        selectedPerfumeHouse: bestMatch.house,
        selectedPerfumeBrand: bestMatch.brand,
        recommendations: ranked.slice(0, 3).map((perfume) => ({
          id: perfume.id,
          name: perfume.name,
          score: perfume.score,
          house: perfume.house,
          brand: perfume.brand,
        })),
      });
    }

    renderSelection(session);

    if (bestMatch) {
      renderFeatured(bestMatch);
      renderAlternates(alternates.slice(0, 2));
    } else {
      featuredPerfume.innerHTML = "<p>No perfumes are available yet.</p>";
      recommendationList.innerHTML = "";
    }
    // If debug UI is present, render a readable breakdown
    const debugToggle = document.getElementById("debugToggle");
    const debugPanel = document.getElementById("debugPanel");
    const debugOutput = document.getElementById("debugOutput");
    if (debugToggle && debugPanel && debugOutput) {
      debugToggle.addEventListener("click", () => {
        const showing = debugPanel.style.display !== "none";
        debugPanel.style.display = showing ? "none" : "block";
        debugToggle.textContent = showing
          ? "Show match details"
          : "Hide match details";
      });

      const debugData = ranked.map((p) => ({
        id: p.id,
        name: p.name,
        score: p.score,
        reasons: p.reasons,
      }));
      debugOutput.textContent = JSON.stringify(debugData, null, 2);
    }
  } catch (error) {
    sessionBadge.textContent = sessionId || "Session unavailable";
    selectionList.innerHTML = `
      <li class="selection-item">
        <span class="selection-item-label">Catalogue error</span>
        <span class="selection-item-value">Unable to load perfume data right now.</span>
      </li>
    `;
    featuredPerfume.innerHTML = `
      <p class="perfume-description">${error.message}</p>
    `;
    recommendationList.innerHTML = "";
  }
});
