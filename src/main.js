const searchView = document.getElementById("searchView");
const resultsView = document.getElementById("resultsView");
const analyzeBtn = document.getElementById("analyzeBtn");
const backBtn = document.getElementById("backBtn");
const searchInput = document.getElementById("searchInput");
const resultsContainer = document.getElementById("resultsContainer");

function showResultsView() {
  searchView.classList.add("hidden");
  resultsView.classList.remove("hidden");
}

function showSearchView() {
  resultsView.classList.add("hidden");
  searchView.classList.remove("hidden");
  resultsContainer.innerHTML = "";
}

async function fetchArticles(query) {
  resultsContainer.innerHTML =
    "<p class='text-slate-400'>Analyzing scientific literature...</p>";

  try {
    const res = await fetch(
      `http://localhost:3001/api/search?q=${encodeURIComponent(query)}`,
    );
    const data = await res.json();

    renderResults(data);
  } catch (err) {
    resultsContainer.innerHTML =
      "<p class='text-red-500'>Error fetching data</p>";
  }
}

function renderResults(articles) {
  resultsContainer.innerHTML = "";

  if (!articles.length) {
    resultsContainer.innerHTML = "<p>No scientific articles found.</p>";
    return;
  }

  articles.forEach((article) => {
    const card = document.createElement("div");
    card.className = "bg-white border rounded-xl p-6 shadow";

    card.innerHTML = `
      <h3 class="font-bold text-lg mb-2">${article.title}</h3>
      <p class="text-sm text-slate-500 mb-2">
        ${article.journal} · ${article.year}
      </p>
      <p class="text-sm text-slate-700 mb-4">${article.abstract}</p>
      <a href="${article.link}" target="_blank"
         class="text-primary font-medium text-sm">
        Read scientific source →
      </a>
    `;

    resultsContainer.appendChild(card);
  });
}

analyzeBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (!query) return;

  showResultsView();
  fetchArticles(query);
});

backBtn.addEventListener("click", showSearchView);

// Quick buttons
document.querySelectorAll(".quick-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    searchInput.value = btn.textContent;
    analyzeBtn.click();
  });
});
