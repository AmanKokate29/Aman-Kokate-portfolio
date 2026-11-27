// Page elements
const header = document.querySelector("#site-header");
const navToggle = document.querySelector(".nav__toggle");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll(".nav__link");
const pageSections = document.querySelectorAll("main section[id]");

// Mobile navigation
function setNavigationOpen(isOpen) {
  if (!navToggle || !navMenu) return;

  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  navMenu.classList.toggle("open", isOpen);
  document.body.classList.toggle("nav-open", isOpen);
}

function closeNavigation() {
  setNavigationOpen(false);
}

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setNavigationOpen(!isOpen);
  });
}

if (navMenu) {
  navMenu.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest(".nav__link")) {
      closeNavigation();
    }
  });
}

window.addEventListener("resize", () => {
  if (window.innerWidth > 980) closeNavigation();
});

// Header scroll state
function updateHeaderState() {
  if (!header) return;

  header.classList.toggle("scrolled", window.scrollY > 20);
}

window.addEventListener("scroll", updateHeaderState, { passive: true });
updateHeaderState();

// Highlight the navigation link for the current section
function setActiveNavigationLink(sectionId) {
  navLinks.forEach((link) => {
    const linkPointsToSection = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("active", linkPointsToSection);
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNavigationLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0
    }
  );

  pageSections.forEach((section) => sectionObserver.observe(section));
}

// Show the current year in the footer
const copyrightYear = document.querySelector("#copyright-year");

if (copyrightYear) {
  copyrightYear.textContent = new Date().getFullYear();
}
