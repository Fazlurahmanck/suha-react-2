const filters = document.querySelector(".blog-filters");
const buttons = [...filters.querySelectorAll("[data-blog-filter]")];
const cards = [...document.querySelectorAll(".blog-list [data-blog-course]")];
const empty = document.querySelector(".blog-empty");

for (const button of buttons) {
  button.addEventListener("click", () => {
    const category = button.dataset.blogFilter;
    for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
    for (const card of cards) card.hidden = category !== "all" && card.dataset.blogCourse !== category;
    empty.hidden = cards.some(card => !card.hidden);
  });
}

filters.hidden = false;
