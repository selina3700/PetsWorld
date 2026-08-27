"use strict";


/* =========================================================
   ELEMENTS
========================================================= */

const body = document.body;

const siteHeader = document.getElementById("siteHeader");

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileLinks = mobileMenu.querySelectorAll("a");

const searchButton = document.getElementById("searchButton");
const searchOverlay = document.getElementById("searchOverlay");
const searchClose = document.getElementById("searchClose");
const searchForm = document.querySelector(".search-form");

const newsletterForm = document.querySelector(".newsletter-form");

const revealElements = document.querySelectorAll(".reveal");
const counterElements = document.querySelectorAll("[data-count]");


/* =========================================================
   HEADER
========================================================= */

function updateHeader() {
  siteHeader.classList.toggle("scrolled", window.scrollY > 30);
}

window.addEventListener("scroll", updateHeader, {
  passive: true
});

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
  const isOpen = mobileMenu.classList.contains("active");

  if (isOpen) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
});

mobileLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1100) {
    closeMobileMenu();
  }
});


/* =========================================================
   SEARCH
========================================================= */

function openSearch() {
  searchOverlay.classList.add("active");
  body.classList.add("search-open");

  const input = searchOverlay.querySelector("input");

  window.setTimeout(() => {
    input.focus();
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

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const input = searchForm.querySelector("input");
  const query = input.value.trim();

  if (!query) {
    input.focus();
    return;
  }

  alert(`Search can be connected later for: "${query}"`);

  input.value = "";
  closeSearch();
});


/* =========================================================
   REVEAL ANIMATION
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
   NUMBER COUNTERS
========================================================= */

function animateCounter(element) {
  const target = Number(element.dataset.count);

  if (!Number.isFinite(target)) {
    return;
  }

  const duration = 1500;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const currentValue = Math.floor(target * easedProgress);

    element.textContent = currentValue.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target.toLocaleString();
    }
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.55
  }
);

counterElements.forEach((counter) => {
  counterObserver.observe(counter);
});


/* =========================================================
   TIMELINE HOVER
========================================================= */

const timelineItems = document.querySelectorAll(".timeline-item");

timelineItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    timelineItems.forEach((otherItem) => {
      otherItem.classList.toggle(
        "muted",
        otherItem !== item
      );
    });
  });

  item.addEventListener("mouseleave", () => {
    timelineItems.forEach((otherItem) => {
      otherItem.classList.remove("muted");
    });
  });
});


/* =========================================================
   NEWSLETTER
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