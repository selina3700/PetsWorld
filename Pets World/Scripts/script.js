"use strict";


/* =========================================================
   ELEMENTS
========================================================= */

const body = document.body;

const siteHeader = document.getElementById("siteHeader");

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileMenuLinks = mobileMenu.querySelectorAll("a");

const searchButton = document.getElementById("searchButton");
const searchOverlay = document.getElementById("searchOverlay");
const searchClose = document.getElementById("searchClose");

const searchForm = document.querySelector(".search-form");
const newsletterForm = document.querySelector(".newsletter-form");

const revealElements = document.querySelectorAll(".reveal");
const statNumbers = document.querySelectorAll("[data-count]");

const desktopNavigationLinks = document.querySelectorAll(".desktop-nav a");
const pageSections = document.querySelectorAll("main section[id]");


/* =========================================================
   HEADER SCROLL STATE
========================================================= */

function updateHeader() {
  if (window.scrollY > 30) {
    siteHeader.classList.add("scrolled");
  } else {
    siteHeader.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();


/* =========================================================
   MOBILE MENU
========================================================= */

function openMobileMenu() {
  menuToggle.classList.add("active");
  mobileMenu.classList.add("active");

  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close navigation menu");

  body.classList.add("menu-open");
}

function closeMobileMenu() {
  menuToggle.classList.remove("active");
  mobileMenu.classList.remove("active");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");

  body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const menuIsOpen = mobileMenu.classList.contains("active");

  if (menuIsOpen) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
});

mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1100) {
    closeMobileMenu();
  }
});


/* =========================================================
   SEARCH OVERLAY
========================================================= */

function openSearch() {
  searchOverlay.classList.add("active");
  body.classList.add("search-open");

  const searchInput = searchOverlay.querySelector("input");

  window.setTimeout(() => {
    searchInput.focus();
  }, 200);
}

function closeSearch() {
  searchOverlay.classList.remove("active");
  body.classList.remove("search-open");
}

searchButton.addEventListener("click", openSearch);
searchClose.addEventListener("click", closeSearch);

searchOverlay.addEventListener("click", (event) => {
  if (event.target === searchOverlay) {
    closeSearch();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSearch();
    closeMobileMenu();
  }
});


/* =========================================================
   REVEAL ON SCROLL
========================================================= */

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});


/* =========================================================
   STAT COUNTERS
========================================================= */

let countersStarted = false;

function animateCounter(element) {
  const target = Number(element.dataset.count);

  if (!Number.isFinite(target)) {
    return;
  }

  const duration = 1600;
  const startTime = performance.now();

  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const currentValue = Math.floor(target * easedProgress);

    element.textContent = currentValue.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target.toLocaleString();
    }
  }

  requestAnimationFrame(updateCounter);
}

const statisticsSection = document.querySelector(".hero-statistics");

const statisticsObserver = new IntersectionObserver(
  (entries, observer) => {
    const [entry] = entries;

    if (!entry.isIntersecting || countersStarted) {
      return;
    }

    countersStarted = true;

    statNumbers.forEach((number, index) => {
      window.setTimeout(() => {
        animateCounter(number);
      }, index * 120);
    });

    observer.unobserve(entry.target);
  },
  {
    threshold: 0.4
  }
);

statisticsObserver.observe(statisticsSection);


/* =========================================================
   ACTIVE NAVIGATION LINK
========================================================= */

const navigationObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const activeSectionId = entry.target.id;

      desktopNavigationLinks.forEach((link) => {
        const linkTarget = link
          .getAttribute("href")
          .replace("#", "");

        link.classList.toggle(
          "active",
          linkTarget === activeSectionId
        );
      });
    });
  },
  {
    threshold: 0.35,
    rootMargin: "-20% 0px -50% 0px"
  }
);

pageSections.forEach((section) => {
  navigationObserver.observe(section);
});


/* =========================================================
   SEARCH FORM
========================================================= */

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const input = searchForm.querySelector("input");
  const query = input.value.trim();

  if (!query) {
    input.focus();
    return;
  }

  console.log(`Search submitted: ${query}`);

  alert(`Search functionality can be connected later for: "${query}"`);

  input.value = "";
  closeSearch();
});


/* =========================================================
   NEWSLETTER FORM
========================================================= */

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const input = newsletterForm.querySelector("input");
  const email = input.value.trim();

  if (!email) {
    input.focus();
    return;
  }

  alert("Thank you for subscribing to Pet World updates.");

  input.value = "";
});