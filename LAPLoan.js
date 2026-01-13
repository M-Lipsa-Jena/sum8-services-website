/* =========================================================
   LAP LOAN PAGE JS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initStickyNavbar();
  initHeroSlider();
  // initEMICalculator();
  initFAQ();
  initSmoothScroll();
  initFormSubmission();

  // Ensure copyright year is always set even if other scripts fail
  try {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  } catch (e) {
    console.error('Footer year update failed', e);
  }
});

/* Mobile menu handled by shared nav.js to avoid duplicate listeners */

/* =========================================================
   2. STICKY NAVBAR (Top Bar + Main Nav)
========================================================= */
function initStickyNavbar() {
  const nav = document.getElementById("mainNav");
  const topBar = document.querySelector(".top-bar");

  if (!nav || !topBar) return;

  const topBarHeight = topBar.offsetHeight;

  window.addEventListener("scroll", () => {
    if (window.scrollY >= topBarHeight) {
      nav.classList.add("sticky-nav");
      document.body.style.paddingTop = nav.offsetHeight + "px";
    } else {
      nav.classList.remove("sticky-nav");
      document.body.style.paddingTop = "0";
    }
  });
}

/* =========================================================
   3. HERO SLIDER
========================================================= */
function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  const dotsContainer = document.querySelector(".hero-dots");

  if (!slides || slides.length === 0 || !dotsContainer) return;

  let slideIndex = 0;
  dotsContainer.innerHTML = "";

  slides.forEach((_, i) => {
    const dot = document.createElement("span");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => {
      slideIndex = i;
      update();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll("span");

  function update() {
    slides.forEach(s => s.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));
    slides[slideIndex]?.classList.add("active");
    dots[slideIndex]?.classList.add("active");
  }

  setInterval(() => {
    slideIndex = (slideIndex + 1) % slides.length;
    update();
  }, 5500);
}

/* =========================================================
   4. SHOW MORE OFFERS
   (Note: initialized immediately if elements exist)
========================================================= */
(function initShowMoreOffers() {
  const showMoreBtn = document.querySelector(".show-more");
  const extraOffers = document.querySelector(".extra-offers");

  if (showMoreBtn && extraOffers) {
    showMoreBtn.addEventListener("click", () => {
      const isHidden = extraOffers.classList.toggle("hidden");
      showMoreBtn.textContent = isHidden
        ? "Show More Offers"
        : "Show Less Offers";
    });
  }
})();

/* =========================================================
   5. EMI CALCULATOR
========================================================= */
/* initEMICalculator removed - using global calculator.js */

/* =========================================================
   6. FAQ ACCORDION
========================================================= */
function initFAQ() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const header = item.querySelector(".faq-header");
    const icon = item.querySelector(".icon");

    if (!header) return;

    header.addEventListener("click", () => {
      const openItem = document.querySelector(".faq-item.active");

      if (openItem && openItem !== item) {
        openItem.classList.remove("active");
        const openIcon = openItem.querySelector(".icon");
        if (openIcon) openIcon.textContent = "+";
      }

      item.classList.toggle("active");
      if (icon) icon.textContent = item.classList.contains("active") ? "+" : "+";
    });
  });
}

/* =========================================================
   7. SMOOTH SCROLL
========================================================= */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });

        // Close mobile menu if open
        const navList = document.querySelector(".nav-list");
        const menuToggle = document.getElementById("mobile-menu");
        if (navList) navList.classList.remove("active");
        if (menuToggle) menuToggle.classList.remove("active");
      }
    });
  });
}

/* =========================================================
   8. FORM SUBMISSION
========================================================= */
function initFormSubmission() {
  const form = document.querySelector(".getloan-form form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    console.log("Form submitted:", data);
    alert("Thank you! Our team will contact you soon.");
    event.target.reset();
  });
}


