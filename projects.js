const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");

for (const filter of filters) {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;
    for (const button of filters) {
      button.classList.toggle("active", button === filter);
      button.setAttribute("aria-pressed", String(button === filter));
    }
    for (const card of cards) {
      card.hidden = category !== "all" && !card.dataset.category.split(/\s+/).includes(category);
    }
  });
}
