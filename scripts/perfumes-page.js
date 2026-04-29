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

  async function loadPerfumes() {
    const response = await fetch("../scripts/perfumes.json", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Unable to load perfume catalogue (${response.status})`);
    }

    return response.json();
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
          <article class="perfume-card">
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

            <a class="perfume-link" href="${perfume.link}" target="_blank" rel="noreferrer">View perfume</a>
          </article>
        `,
      )
      .join("");
  } catch (error) {
    grid.innerHTML = `
      <div class="empty">
        Unable to load perfumes right now: ${error.message}
      </div>
    `;
  }
});
