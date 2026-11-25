(() => {
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const searchInput = document.getElementById("project-search");
  const cards = Array.from(document.querySelectorAll(".project-card"));
  const counterEl = document.getElementById("project-count");
  const emptyState = document.getElementById("empty-state");
  const resetBtn = document.getElementById("reset-filters");

  let activeCategory = "all";
  let searchQuery = "";

  function applyFilters() {
    let visible = 0;

    cards.forEach((card) => {
      const category = card.dataset.category || "";
      const haystack = (card.dataset.search || card.textContent || "").toLowerCase();

      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesQuery = !searchQuery || haystack.includes(searchQuery);
      const show = matchesCategory && matchesQuery;

      card.hidden = !show;
      if (show) visible += 1;
    });

    if (counterEl) {
      counterEl.textContent = `Showing ${visible} of ${cards.length} projects`;
    }

    if (emptyState) {
      emptyState.hidden = visible > 0;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.filter || "all";
      filterButtons.forEach((item) => {
        const selected = item === btn;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value.trim().toLowerCase();
      applyFilters();
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "/" &&
        document.activeElement !== searchInput &&
        !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName || "")
      ) {
        event.preventDefault();
        searchInput.focus();
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeCategory = "all";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      filterButtons.forEach((item) => {
        const isAll = item.dataset.filter === "all";
        item.classList.toggle("is-active", isAll);
        item.setAttribute("aria-pressed", String(isAll));
      });
      applyFilters();
    });
  }

  applyFilters();
})();
