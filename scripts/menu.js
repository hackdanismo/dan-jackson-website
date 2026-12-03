const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
const menuOverlay = document.getElementById("menuOverlay");

function setMenuOpen(isOpen) {
  for (const element of [burger, menu, menuOverlay]) {
    element.classList.toggle("active", isOpen);
  }
  document.body.classList.toggle("menu-open", isOpen);
  burger.setAttribute("aria-expanded", String(isOpen));
  burger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

burger.addEventListener("click", () => {
  setMenuOpen(!menu.classList.contains("active"));
});

// Delegate link clicks, including clicks on elements nested inside a link.
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

// Explicit ESM avoids CommonJS compatibility wrappers in the browser bundle.
export {};
