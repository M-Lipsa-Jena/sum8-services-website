/* =========================================================
   HOME LOAN PAGE JS - REFACTORED & PROFESSIONAL
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initStickyNavbar();
  initNavbarScrollEffect();
  initShowMoreOffers();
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
  const topBar = document.querySelector(".top-bar");
  const mainNav = document.getElementById("mainNav");
  const loanSubnav = document.getElementById("loanSubnav");

  if (!mainNav) return;

  window.addEventListener("scroll", () => {
    const topBarHeight = topBar ? topBar.offsetHeight : 0;

    if (window.scrollY >= topBarHeight) {
      mainNav.classList.add("sticky-nav");
      document.body.style.paddingTop = `${mainNav.offsetHeight}px`;

      if (loanSubnav) {
        loanSubnav.style.top = `${mainNav.offsetHeight}px`;
      }
    } else {
      mainNav.classList.remove("sticky-nav");
      document.body.style.paddingTop = "0";

      if (loanSubnav) {
        loanSubnav.style.top = "0";
      }
    }
  });
}

/* =========================================================
   3. NAVBAR BACKGROUND CHANGE ON SCROLL
========================================================= */
function initNavbarScrollEffect() {
  const scrollNav = document.getElementById("navbar");
  if (!scrollNav) return;

  window.addEventListener("scroll", () => {
    scrollNav.classList.toggle("scrolled", window.scrollY > 50);
  });
}

/* =========================================================
   4. SHOW MORE OFFERS
========================================================= */
function initShowMoreOffers() {
  const showMoreBtn = document.querySelector(".show-more");
  const extraOffers = document.querySelector(".extra-offers");

  if (showMoreBtn && extraOffers) {
    showMoreBtn.addEventListener("click", () => {
      const isHidden = extraOffers.classList.toggle("hidden");
      showMoreBtn.textContent = isHidden ? "Show More Offers" : "Show Less Offers";
    });
  }
}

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
      if (icon) icon.textContent = item.classList.contains("active") ? "+" : "+"; // Keeping logic consistent with original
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
        document.querySelector(".nav-list")?.classList.remove("active");
        document.getElementById("mobile-menu")?.classList.remove("active");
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



