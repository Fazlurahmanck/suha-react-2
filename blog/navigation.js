const menuButton = document.querySelector(".hamburger");
const navLinks = document.getElementById("navLinks");

function setMenuOpen(open) {
  navLinks.classList.toggle("show", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => setMenuOpen(!navLinks.classList.contains("show")));
navLinks.addEventListener("click", event => {
  if (event.target.closest("a")) setMenuOpen(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navLinks.classList.contains("show")) {
    setMenuOpen(false);
    menuButton.focus();
  }
});
