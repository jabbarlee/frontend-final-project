document.addEventListener("DOMContentLoaded", () => {
  const out = document.getElementById("sessionsList");
  function render() {
    const sessionsObj = window.MixMistScentStorage.getAllSessions() || {};
    const ids = Object.keys(sessionsObj).sort((a, b) => {
      const A = sessionsObj[a].updatedAt || sessionsObj[a].createdAt;
      const B = sessionsObj[b].updatedAt || sessionsObj[b].createdAt;
      return (B || "").localeCompare(A || "");
    });

    if (!ids.length) {
      out.innerHTML =
        '<div class="empty">No saved sessions yet. Try the Finder to create one.</div>';
      return;
    }

    out.innerHTML = "";
    ids.forEach((id) => {
      const s = sessionsObj[id];
      const container = document.createElement("article");
      container.className = "session-card";

      const title = document.createElement("div");
      title.className = "session-card-header";
      title.innerHTML = `<strong>${s.id}</strong> <span class="session-meta">${new Date(s.createdAt).toLocaleString()}</span>`;

      const answers = document.createElement("ul");
      answers.className = "session-answers";

      const fields = [
        "baseNotes",
        "heartNotes",
        "topNotes",
        "environment",
        "occasion",
      ];
      fields.forEach((k) => {
        const li = document.createElement("li");
        const label =
          k === "baseNotes"
            ? "Base"
            : k === "heartNotes"
              ? "Heart"
              : k === "topNotes"
                ? "Top"
                : k[0].toUpperCase() + k.slice(1);
        const val = (s.answers && s.answers[k]) || "—";
        li.textContent = `${label}: ${val}`;
        answers.appendChild(li);
      });

      const actions = document.createElement("div");
      actions.className = "session-actions";
      const viewLink = document.createElement("a");
      viewLink.href = `perfume.html?sessionId=${s.id}`;
      viewLink.textContent = "View results";
      viewLink.className = "btn-secondary";

      const resumeLink = document.createElement("a");
      resumeLink.href = `finder.html?sessionId=${s.id}`;
      resumeLink.textContent = "Resume";
      resumeLink.className = "btn-primary";

      actions.appendChild(viewLink);
      actions.appendChild(resumeLink);

      container.appendChild(title);
      container.appendChild(answers);
      container.appendChild(actions);

      out.appendChild(container);
    });
  }

  render();
});
