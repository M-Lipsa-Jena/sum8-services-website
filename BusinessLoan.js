
/* ===================================================================
   MAIN NAVBAR STICKY (top-bar + mainNav)
=================================================================== */
const topBar = document.querySelector(".top-bar");
const mainNav = document.getElementById("mainNav");
const loanSubnav = document.getElementById("loanSubnav");

window.addEventListener("scroll", () => {
  const topBarHeight = topBar ? topBar.offsetHeight : 0;

  if (window.scrollY >= topBarHeight) {
    if (mainNav) {
      mainNav.classList.add("sticky-nav");
      document.body.style.paddingTop = mainNav.offsetHeight + "px";
    } else {
      document.body.style.paddingTop = "0";
    }

    // Subnav sticks exactly below main nav
    if (loanSubnav && mainNav) {
      loanSubnav.style.top = mainNav.offsetHeight + "px";
    } else if (loanSubnav) {
      loanSubnav.style.top = "0";
    }
  } else {
    if (mainNav) mainNav.classList.remove("sticky-nav");
    document.body.style.paddingTop = "0";
    if (loanSubnav) loanSubnav.style.top = "0";
  }
});

/* ===================================================================
   NAVBAR BACKGROUND CHANGE ON SCROLL
=================================================================== */
window.addEventListener("scroll", function () {
  const scrollNav = document.getElementById("navbar");
  if (!scrollNav) return;

  if (window.scrollY > 50) scrollNav.classList.add("scrolled");
  else scrollNav.classList.remove("scrolled");
});


/* ===================================================================
   SHOW MORE OFFERS
=================================================================== */
const showMoreBtn = document.querySelector(".show-more");
const extraOffers = document.querySelector(".extra-offers");

if (showMoreBtn) {
  showMoreBtn.addEventListener("click", () => {
    const isHidden = extraOffers.classList.toggle("hidden");
    showMoreBtn.textContent = isHidden ? "Show More Offers" : "Show Less Offers";
  });
}


/* ===================================================================
   EMI CALCULATOR
=================================================================== */

/* ===================================================================
   EMI CALCULATOR
=================================================================== */

/* Logic moved to calculator.js */




/* =========================================================
   FAQ TOGGLE 
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const header = item.querySelector(".faq-header");
    if (!header) return;

    header.addEventListener("click", () => {
      const openItem = document.querySelector(".faq-item.active");

      if (openItem && openItem !== item) {
        openItem.classList.remove("active");
      }

      item.classList.toggle("active");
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


/* ===================================================================
   FORM SUBMISSION
=================================================================== */
function handleSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);

  console.log("Form submitted:", data);
  alert("Thank you! Our team will contact you soon.");
  event.target.reset();
}


/* ===================================================================
   SMOOTH SCROLLING
=================================================================== */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      document.getElementById("navLinks")?.classList.remove("active");
    }
  });
});

/* Mobile menu handled by shared nav.js to avoid duplicate listeners */

