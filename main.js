const scrollBtn = document.querySelector(".scroll");
if (scrollBtn) {
  window.addEventListener("scroll", () => {
    scrollBtn.classList.toggle("show", window.scrollY >= 150);
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

const navContainer = document.querySelector("nav .container");
const toggleBtn = document.querySelector(".navbar-toggler");
const navList = document.querySelector("nav ul");

if (toggleBtn && navList) {
  toggleBtn.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", isOpen);
    if (navContainer) {
      navContainer.classList.toggle("menu-open", isOpen);
    }
  });

  // إغلاق القائمة تلقائياً بعد الضغط على أي رابط في الهاتف
  navList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navList.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
      if (navContainer) {
        navContainer.classList.remove("menu-open");
      }
    });
  });
}

const yearEl = document.getElementById("current-year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}