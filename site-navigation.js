const navigation = document.querySelector(".site-navigation");
const menuButton = navigation.querySelector(".site-menu-button");
const navigationLinks = navigation.querySelector(".site-navigation-links");

function closeSiteMenu() {
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", String(menuButton.getAttribute("aria-expanded") !== "true"));
});

navigationLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeSiteMenu();
});

document.addEventListener("click", (event) => {
  if (!navigation.contains(event.target)) closeSiteMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeSiteMenu();
    menuButton.focus();
  }
});

window.matchMedia("(min-width: 901px)").addEventListener("change", closeSiteMenu);
