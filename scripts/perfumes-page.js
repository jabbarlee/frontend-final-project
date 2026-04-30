document.addEventListener("DOMContentLoaded", async () => {
  const grid = document.getElementById("perfumesGrid");

  function formatList(values) {
    return Array.isArray(values) && values.length ? values.join(", ") : "—";
  }

  function noteChips(label, notes) {
    return (Array.isArray(notes) ? notes : [])
      .map((note) => `<span class="note-chip">${label}: ${note}</span>`)
      .join("");
  }

  function detailHref(perfumeId) {
    return `perfume-detail.html?id=${encodeURIComponent(perfumeId)}`;
  }

  const FALLBACK_PERFUMES = [
    {
      id: "rp-001",
      name: "Sauvage",
      house: "Designer",
      brand: "Dior",
      link: "https://example.com/perfumes/dior-sauvage",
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
      link: "https://example.com/perfumes/chanel-bleu-de-chanel",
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
      link: "https://example.com/perfumes/pdm-layton",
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
      link: "https://example.com/perfumes/creed-aventus",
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
      link: "https://example.com/perfumes/mfk-baccarat-rouge-540",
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
      link: "https://example.com/perfumes/tom-ford-tobacco-vanille",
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
      link: "https://example.com/perfumes/hermes-terre-d-hermes",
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
      link: "https://example.com/perfumes/armani-adg-profumo",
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
      link: "https://example.com/perfumes/ysl-la-nuit-de-l-homme",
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
      link: "https://example.com/perfumes/dg-the-one",
      concentration: "Eau de Parfum",
      description:
        "A refined, classic fragrance with a warm tobacco-amber signature and a polished date-night vibe.",
      notes: {
        top: ["grapefruit", "coriander", "basil"],
        heart: ["ginger", "cardamom", "orange blossom"],
        base: ["amber", "tobacco", "cedar"],
        key: ["warm", "spicy", "elegant"],
      },
      bestFor: {
        seasons: ["fall", "winter"],
        occasions: ["date-night", "formal", "evening"],
        environments: ["fall", "winter"],
      },
    },
  ];

  async function loadPerfumes() {
    const sources = ["../scripts/perfumes.json", "perfumes.json"];

    for (const source of sources) {
      try {
        const response = await fetch(source, { cache: "no-store" });
        if (!response.ok) {
          continue;
        }

        const data = await response.json();
        if (Array.isArray(data) && data.length) {
          return data;
        }
      } catch {
        // Try the next source.
      }
    }

    return FALLBACK_PERFUMES;
  }

  try {
    const perfumes = await loadPerfumes();

    if (!Array.isArray(perfumes) || !perfumes.length) {
      grid.innerHTML =
        '<div class="empty">No perfumes found in the catalogue.</div>';
      return;
    }

    grid.innerHTML = perfumes
      .map(
        (perfume) => `
          <a class="perfume-card perfume-card-link" href="${detailHref(perfume.id)}" aria-label="Open details for ${perfume.name}">
            <div class="perfume-card-topline">
              <div>
                <p class="perfume-house">${perfume.house} / ${perfume.brand}</p>
                <h2 class="perfume-card-title">${perfume.name}</h2>
              </div>
              <span class="perfume-badge">${perfume.concentration}</span>
            </div>

            <p class="perfume-card-copy">${perfume.description}</p>

            <div class="note-chips">
              ${noteChips("Top", perfume.notes?.top)}
              ${noteChips("Heart", perfume.notes?.heart)}
              ${noteChips("Base", perfume.notes?.base)}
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

            <span class="perfume-link perfume-link--local">View details</span>
          </a>
        `,
      )
      .join("");
  } catch (error) {
    grid.innerHTML = `
      <div class="empty">
        Unable to load perfumes right now: ${error.message}. Showing the
        built-in catalogue is disabled in this environment.
      </div>
    `;
  }
});
