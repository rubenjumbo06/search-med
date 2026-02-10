// ===============================
// Search-Med | panel.js
// ===============================
// Carga contexto científico desde el backend
// Backend esperado: http://localhost:3001/api/search
// ===============================

const API_URL = "http://localhost:3001/api/search";
const resultsContainer = document.getElementById("scientific-results");
const queryLabel = document.getElementById("query-label");

// --------------------------------
// Obtener query desde URL (?q=)
// --------------------------------
const params = new URLSearchParams(window.location.search);
const query = params.get("q");

if (!query) {
  resultsContainer.innerHTML = `
    <p class="text-xs text-slate-500 italic">
      No search query provided.
    </p>
  `;
} else {
  queryLabel.textContent = `Query: ${query}`;
  loadScientificContext(query);
}

// --------------------------------
// Fetch principal
// --------------------------------
async function loadScientificContext(searchTerm) {
  resultsContainer.innerHTML = `
    <p class="text-xs text-slate-500 italic">
      Loading scientific literature…
    </p>
  `;

  try {
    const response = await fetch(
      `${API_URL}?q=${encodeURIComponent(searchTerm)}`,
    );

    if (!response.ok) {
      throw new Error("Backend error");
    }

    const data = await response.json();

    if (!data.articles || data.articles.length === 0) {
      resultsContainer.innerHTML = `
        <p class="text-xs text-slate-500 italic">
          No scientific articles found for this query.
        </p>
      `;
      return;
    }

    renderArticles(data.articles);
  } catch (error) {
    console.error(error);
    resultsContainer.innerHTML = `
      <p class="text-xs text-red-400 italic">
        Unable to connect to the backend.
      </p>
    `;
  }
}

// --------------------------------
// Renderizado de artículos
// --------------------------------
function renderArticles(articles) {
  resultsContainer.innerHTML = "";

  articles.forEach((article) => {
    const card = document.createElement("div");
    card.className = "space-y-2";

    card.innerHTML = `
      <div class="flex items-center gap-2">
        <span class="inline-block px-2 py-0.5 text-[10px] font-bold rounded
          ${
            article.source === "Guideline"
              ? "bg-slate-800 text-slate-300"
              : "bg-primary/10 text-primary"
          }">
          ${article.source || "ARTICLE"}
        </span>
        <span class="text-[10px] text-slate-400">
          ${article.year || "—"}
        </span>
      </div>

      <h4 class="text-xs font-bold text-slate-100 leading-relaxed">
        ${article.title}
      </h4>

      <p class="text-xs text-slate-400 leading-relaxed">
        ${article.abstract || "No abstract available."}
      </p>

      ${
        article.url
          ? `
        <a
          href="${article.url}"
          target="_blank"
          class="text-[10px] text-primary font-semibold hover:underline flex items-center gap-1"
        >
          Read full paper
          <span class="material-symbols-outlined text-[10px]">open_in_new</span>
        </a>
      `
          : ""
      }
    `;

    resultsContainer.appendChild(card);

    const divider = document.createElement("div");
    divider.className = "h-px bg-borderDark";
    resultsContainer.appendChild(divider);
  });
}
