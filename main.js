const scrollBtn = document.querySelector(".scroll");
if (scrollBtn) {
  window.addEventListener("scroll", () => {
    scrollBtn.classList.toggle("show", window.scrollY >= 150);
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const navContainer = document.querySelector("nav .container");
const toggleBtn = document.querySelector(".navbar-toggler");
const navList = document.querySelector("nav ul");
const navCollapse = document.querySelector("nav .navbar-collapse");
const navMenuTarget = navCollapse || navList;

if (toggleBtn && navMenuTarget) {
  toggleBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const isOpen = navMenuTarget.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    if (navContainer) navContainer.classList.toggle("menu-open", isOpen);
  });

  navMenuTarget.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenuTarget.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
      if (navContainer) navContainer.classList.remove("menu-open");
    });
  });
}

const yearEl = document.getElementById("current-year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}