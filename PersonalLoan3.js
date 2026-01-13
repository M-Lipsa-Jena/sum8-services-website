/* =========================================================
   PERSONAL LOAN PAGE JS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {



  /* =========================================================
     NAVBAR BACKGROUND CHANGE
  ========================================================= */
  const scrollNav = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (!scrollNav) return;
    scrollNav.classList.toggle("scrolled", window.scrollY > 50);
  });

  /* =========================================================
     SHOW MORE OFFERS
  ========================================================= */
  const showMoreBtn = document.querySelector(".show-more");
  const extraOffers = document.querySelector(".extra-offers");

  if (showMoreBtn && extraOffers) {
    showMoreBtn.addEventListener("click", () => {
      const hidden = extraOffers.classList.toggle("hidden");
      showMoreBtn.textContent = hidden
        ? "Show More Offers"
        : "Show Less Offers";
    });
  }

  /* =========================================================
     EMI CALCULATOR
  ========================================================= */

  const loanAmount = document.getElementById("loanAmount");
  // Logic moved to calculator.js


  /* =========================================================
     FAQ ACCORDION (CORRECT FOR YOUR HTML)
  ========================================================= */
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


  /* =========================================================
     SMOOTH SCROLL
  ========================================================= */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") {
        e.preventDefault();
        return;
      }

      e.preventDefault();
      try {
        const target = document.querySelector(href);
        target?.scrollIntoView({ behavior: "smooth" });
        // Close mobile menu if open (using the correct selector from nav.js logic might be better, but keeping existing logic safe)
        document.querySelector(".nav-list")?.classList.remove("active");
        document.querySelector(".menu-toggle")?.classList.remove("active");
      } catch (err) {
        console.warn("Smooth scroll error:", err);
      }
    });
  });

  // Ensure copyright year is always set even if other scripts fail
  try {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  } catch (e) {
    console.error('Footer year update failed', e);
  }

});




