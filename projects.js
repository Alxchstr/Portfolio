const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".project-card");
const filterStatus = document.getElementById("filter-status");

for (const filter of filters) {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;
    for (const button of filters) {
      button.classList.toggle("active", button === filter);
      button.setAttribute("aria-pressed", String(button === filter));
    }
    let visibleCount = 0;
    for (const card of cards) {
      card.hidden = category !== "all" && !card.dataset.category.split(/\s+/).includes(category);
      if (!card.hidden) visibleCount += 1;
    }
    filterStatus.textContent = `${visibleCount} ${visibleCount === 1 ? "project" : "projects"} shown.`;
  });
}
