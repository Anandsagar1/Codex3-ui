const navToggle = document.querySelector(".nav-toggle");
const header = document.querySelector("header");
const navLinks = document.querySelector(".nav-links");

const closeNav = () => {
  header?.classList.remove("nav-open");
  navToggle?.setAttribute("aria-expanded", "false");
};

navToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

navLinks?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    closeNav();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 640) {
    closeNav();
  }
});
