document.addEventListener("DOMContentLoaded", async () => {
  const title = document.getElementById("detailTitle");
  const subtitle = document.getElementById("detailSubtitle");
  const view = document.getElementById("detailView");
  const params = new URLSearchParams(window.location.search);
  const perfumeId = params.get("id");

  const FALLBACK_PERFUMES = [
    {
      id: "rp-001",
      name: "Sauvage",
      house: "Designer",
      brand: "Dior",
      image:
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80",
      concentration: "Eau de Toilette",
      description:
        "A radically fresh composition that is raw and noble all at once, blending spicy citrus with ambery woods.",
      notes: {
        top: ["Calabrian bergamot", "pepper"],
        heart: [
          "Sichuan pepper",
          "lavender",
          "pink pepper",
          "vetiver",
          "patchouli",
          "geranium",
          "elemi",
        ],
        base: ["ambroxan", "cedar", "labdanum"],
        key: ["fresh", "spicy", "versatile"],
      },
      bestFor: {
        seasons: ["spring", "summer", "fall", "winter"],
        occasions: ["casual", "gym", "office"],
        environments: ["spring", "summer", "fall", "winter"],
      },
    },
    {
      id: "rp-002",
      name: "Bleu de Chanel",
      house: "Designer",
      brand: "Chanel",
      image:
        "https://images.unsplash.com/photo-1523293115678-02a00bf8a7de?auto=format&fit=crop&w=600&q=80",
      concentration: "Eau de Parfum",
      description:
        "A woody aromatic fragrance that reveals the spirit of a man who chooses his own destiny, balancing citrus with deep woods.",
      notes: {
        top: ["grapefruit", "lemon", "mint", "pink pepper"],
        heart: ["ginger", "nutmeg", "jasmine", "iso e super"],
        base: [
          "incense",
          "vetiver",
          "cedar",
          "sandalwood",
          "patchouli",
          "labdanum",
          "white musk",
        ],
        key: ["citrus", "woody", "elegant"],
      },
      bestFor: {
        seasons: ["spring", "summer", "fall", "winter"],
        occasions: ["office", "date-night", "formal"],
        environments: ["spring", "summer", "fall", "winter"],
      },
    },
    {
      id: "rp-003",
      name: "Layton",
      house: "Niche",
      brand: "Parfums de Marly",
      image:
        "https://images.unsplash.com/photo-1595532545585-6188288eb197?auto=format&fit=crop&w=600&q=80",
      concentration: "Eau de Parfum",
      description:
        "A seductive oriental floral fragrance with an intense olfactory signature, opening with bergamot and matching it with sweet apple and vanilla.",
      notes: {
        top: ["apple", "lavender", "bergamot", "mandarin orange"],
        heart: ["geranium", "violet", "jasmine"],
        base: [
          "vanilla",
          "cardamom",
          "sandalwood",
          "pepper",
          "patchouli",
          "guaiac wood",
        ],
        key: ["sweet", "spicy", "alluring"],
      },
      bestFor: {
        seasons: ["fall", "winter", "spring"],
        occasions: ["date-night", "clubbing", "formal"],
        environments: ["fall", "winter"],
      },
    },
    {
      id: "rp-004",
      name: "Aventus",
      house: "Niche",
      brand: "Creed",
      image:
        "https://images.unsplash.com/photo-1615486511484-93361e605d68?auto=format&fit=crop&w=600&q=80",
      concentration: "Eau de Parfum",
      description:
        "A sophisticated fruity-rich scent with a smoky dry down, celebrating strength, power, and success.",
      notes: {
        top: ["pineapple", "bergamot", "black currant", "apple"],
        heart: ["birch", "patchouli", "Moroccan jasmine", "rose"],
        base: ["musk", "oakmoss", "ambergris", "vanilla"],
        key: ["fruity", "smoky", "masculine"],
      },
      bestFor: {
        seasons: ["spring", "summer", "fall"],
        occasions: ["office", "formal", "casual"],
        environments: ["spring", "summer", "fall"],
      },
    },
    {
      id: "rp-005",
      name: "Baccarat Rouge 540",
      house: "Niche",
      brand: "Maison Francis Kurkdjian",
      image:
        "https://images.unsplash.com/photo-1587403204739-16629cb1f1c2?auto=format&fit=crop&w=600&q=80",
      concentration: "Eau de Parfum",
      description:
        "A luminous and sophisticated perfume that lays on the skin like an amber floral and woody breeze.",
      notes: {
        top: ["saffron", "jasmine"],
        heart: ["amberwood", "ambergris"],
        base: ["fir resin", "cedar"],
        key: ["sweet", "airy", "luxurious"],
      },
      bestFor: {
        seasons: ["fall", "winter", "spring"],
        occasions: ["date-night", "formal", "special-event"],
        environments: ["fall", "winter", "spring"],
      },
    },
    {
      id: "rp-006",
      name: "Tobacco Vanille",
      house: "Niche",
      brand: "Tom Ford",
      image:
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
      concentration: "Eau de Parfum",
      description:
        "An opulent, warm, and iconic scent reminiscent of an English gentleman's club.",
      notes: {
        top: ["tobacco leaf", "spicy notes"],
        heart: ["vanilla", "cacao", "tonka bean", "tobacco blossom"],
        base: ["dried fruits", "woody notes"],
        key: ["sweet", "tobacco", "cozy"],
      },
      bestFor: {
        seasons: ["fall", "winter"],
        occasions: ["date-night", "formal", "cozy"],
        environments: ["fall", "winter"],
      },
    },
    {
      id: "rp-007",
      name: "Terre d'Hermès",
      house: "Designer",
      brand: "Hermès",
      image:
        "https://images.unsplash.com/photo-1583753075968-1236ccbfc83c?auto=format&fit=crop&w=600&q=80",
      concentration: "Eau de Toilette",
      description:
        "A symbolic narrative revolving around a raw material and its metamorphosis, mixing citrus with mineral and earthy notes.",
      notes: {
        top: ["orange", "grapefruit"],
        heart: ["pepper", "pelargonium"],
        base: ["vetiver", "cedar", "patchouli", "benzoin"],
        key: ["earthy", "citrus", "mature"],
      },
      bestFor: {
        seasons: ["spring", "fall", "summer"],
        occasions: ["office", "formal", "signature"],
        environments: ["spring", "fall"],
      },
    },
    {
      id: "rp-008",
      name: "Acqua di Giò Profumo",
      house: "Designer",
      brand: "Giorgio Armani",
      image:
        "https://images.unsplash.com/photo-1512496015851-a1acdf341a02?auto=format&fit=crop&w=600&q=80",
      concentration: "Parfum",
      description:
        "An elegant, deeply aquatic fragrance that marries volcanic rock and deep ocean waters.",
      notes: {
        top: ["sea notes", "bergamot"],
        heart: ["rosemary", "sage", "geranium"],
        base: ["incense", "patchouli"],
        key: ["aquatic", "aromatic", "dark"],
      },
      bestFor: {
        seasons: ["spring", "summer", "fall"],
        occasions: ["office", "casual", "formal"],
        environments: ["spring", "summer"],
      },
    },
    {
      id: "rp-009",
      name: "La Nuit de L'Homme",
      house: "Designer",
      brand: "Yves Saint Laurent",
      image:
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80",
      concentration: "Eau de Toilette",
      description:
        "A story of intensity, bold sensuality, and seduction that lies half-way between restraint and abandon.",
      notes: {
        top: ["cardamom"],
        heart: ["lavender", "Virginia cedar", "bergamot"],
        base: ["vetiver", "caraway"],
        key: ["spicy", "romantic", "intimate"],
      },
      bestFor: {
        seasons: ["fall", "winter", "spring"],
        occasions: ["date-night", "intimate"],
        environments: ["fall", "winter"],
      },
    },
    {
      id: "rp-010",
      name: "The One for Men",
      house: "Designer",
      brand: "Dolce & Gabbana",
      image:
        "https://images.unsplash.com/photo-1608528577891-eb05eb34ea1c?auto=format&fit=crop&w=600&q=80",
      concentration: "Eau de Parfum",
      description:
        "An elegant, sensual perfume that is decidedly modern but also a unique, timeless classic with an amber-tobacco core.",
      notes: {
        top: ["grapefruit", "coriander", "basil"],
        heart: ["ginger", "cardamom", "orange blossom"],
        base: ["amber", "tobacco", "cedar"],
        key: ["warm", "spicy", "amber"],
      },
      bestFor: {
        seasons: ["fall", "winter"],
        occasions: ["date-night", "formal"],
        environments: ["fall", "winter"],
      },
    },
  ];

  function formatList(values) {
    return Array.isArray(values) && values.length ? values.join(", ") : "—";
  }

  function buildNoteChips(label, notes) {
    return (Array.isArray(notes) ? notes : [])
      .map((note) => `<span class="note-chip">${label}: ${note}</span>`)
      .join("");
  }

  function buildMedia(perfume) {
    if (perfume.image) {
      return `
        <div class="perfume-detail-media">
          <img class="perfume-detail-image" src="${perfume.image}" alt="${perfume.name} perfume image" />
        </div>
      `;
    }

    return `
      <div class="perfume-detail-media perfume-detail-media--placeholder" aria-hidden="true">
        <span class="perfume-detail-placeholder">No image available</span>
      </div>
    `;
  }

  async function loadPerfumes() {
    try {
      const response = await fetch("../scripts/perfumes.json", {
        cache: "no-store",
      });
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length) {
          return data;
        }
      }
    } catch {
      // fall back below
    }

    return FALLBACK_PERFUMES;
  }

  if (!perfumeId) {
    title.textContent = "Perfume not found";
    subtitle.textContent = "No perfume was selected.";
    view.innerHTML =
      '<div class="empty">Open this page from the Perfumes catalogue.</div>';
    return;
  }

  const perfumes = await loadPerfumes();
  const perfume = perfumes.find((item) => item.id === perfumeId);

  if (!perfume) {
    title.textContent = "Perfume not found";
    subtitle.textContent = "The selected perfume could not be loaded.";
    view.innerHTML = `
      <div class="empty">
        We couldn't find a perfume with id ${perfumeId}. Go back to the catalogue and choose another one.
      </div>
    `;
    return;
  }

  title.textContent = perfume.name;
  subtitle.textContent = `${perfume.house} / ${perfume.brand}`;

  view.innerHTML = `
    <article class="perfume-detail-card">
      ${buildMedia(perfume)}

      <div class="perfume-detail-body">
        <div class="perfume-card-topline">
          <div>
            <p class="perfume-house">${perfume.house} / ${perfume.brand}</p>
            <h2 class="perfume-card-title">${perfume.name}</h2>
          </div>
          <span class="perfume-badge">${perfume.concentration}</span>
        </div>

        <p class="perfume-card-copy">${perfume.description}</p>

        <div class="detail-actions">
          <a class="btn-secondary" href="perfumes.html">Back to perfumes</a>
        </div>

        <div class="note-chips">
          ${buildNoteChips("Top", perfume.notes?.top)}
          ${buildNoteChips("Heart", perfume.notes?.heart)}
          ${buildNoteChips("Base", perfume.notes?.base)}
        </div>

        <div class="perfume-meta-grid perfume-meta-grid--compact">
          <div class="perfume-meta-card">
            <span class="meta-label">Best seasons</span>
            <span class="meta-value">${formatList(perfume.bestFor?.seasons)}</span>
          </div>
          <div class="perfume-meta-card">
            <span class="meta-label">Best occasions</span>
            <span class="meta-value">${formatList(perfume.bestFor?.occasions)}</span>
          </div>
          <div class="perfume-meta-card">
            <span class="meta-label">Best environments</span>
            <span class="meta-value">${formatList(perfume.bestFor?.environments)}</span>
          </div>
        </div>
      </div>
    </article>
  `;
});
