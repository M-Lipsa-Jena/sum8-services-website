/* =========================================================
   GLOBAL SAFE DOM READY
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Mobile Menu first so it works even if other scripts fail
  try { initMobileMenu(); } catch (e) { console.error("Mobile Menu Error:", e); }

  try { initStickyNavbar(); } catch (e) { console.error("Sticky Nav Error:", e); }
  try { initHeroSlider(); } catch (e) { console.error("Hero Slider Error:", e); }
  try { initServiceCards(); } catch (e) { console.error("Service Cards Error:", e); }
  try { initServiceCarousel(); } catch (e) { console.error("Carousel Error:", e); }

  try { initFAQAccordion(); } catch (e) { console.error("FAQ Error:", e); }
  try { initSmoothScroll(); } catch (e) { console.error("Smooth Scroll Error:", e); }


  // Ensure copyright year is always set even if other scripts fail
  try {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  } catch (e) {
    console.error('Footer year update failed', e);
  }
});

/* =========================================================
   1. STICKY NAVBAR (After Top Bar)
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
   2. HERO SLIDER + DOTS + TYPING EFFECT
========================================================= */
function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  const dotsContainer = document.querySelector(".hero-dots");

  if (!slides || slides.length === 0 || !dotsContainer) return;

  let slideIndex = 0;

  // clear existing dots (if any)
  dotsContainer.innerHTML = "";

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement("span");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll("span");

  function goToSlide(i) {
    slideIndex = i;
    updateSlider();
  }

  function updateSlider() {
    slides.forEach((s) => s.classList.remove("active"));
    dots.forEach((d) => d.classList.remove("active"));

    slides[slideIndex]?.classList.add("active");
    dots[slideIndex]?.classList.add("active");
  }

  // Auto slide
  setInterval(() => {
    slideIndex = (slideIndex + 1) % slides.length;
    updateSlider();
  }, 5500);

  return { goToSlide, updateSlider };
}


/* =========================================================
   3. SERVICES SECTION – LEARN MORE TOGGLE
========================================================= */
function initServiceCards() {
  document.querySelectorAll("[data-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      const details = card.querySelector("[data-details]");

      details.classList.toggle("open");
      btn.textContent = details.classList.contains("open")
        ? "Show less"
        : "Learn more";
    });
  });
}

// Apply Now (global use)
function applyNow(loanType) {
  alert("Applying for: " + loanType);
  // window.location.href = `apply-form.html?loan=${loanType}`;
}

/* =========================================================
   4. SERVICE CAROUSEL (DESKTOP + SWIPE)
========================================================= */
function initServiceCarousel() {
  const track = document.querySelector(".cards-track");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const cards = document.querySelectorAll(".service-card");

  if (!track || !cards.length) return;

  let index = 0;
  const cardWidth = 340;
  const totalCards = cards.length;

  function slideTo(i) {
    track.classList.add("fade");
    setTimeout(() => {
      track.style.transform = `translateX(-${i * cardWidth}px)`;
      track.classList.remove("fade");
    }, 250);
  }

  nextBtn?.addEventListener("click", () => {
    index = (index + 1) % totalCards;
    slideTo(index);
  });

  prevBtn?.addEventListener("click", () => {
    index = (index - 1 + totalCards) % totalCards;
    slideTo(index);
  });

  /* Swipe Support */
  let startX = 0;

  track.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });

  track.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;

    if (diff > 50) index = (index + 1) % totalCards;
    if (diff < -50) index = (index - 1 + totalCards) % totalCards;

    slideTo(index);
  });
}

/* =========================================================
     EMI CALCULATOR
  ========================================================= */




/* =========================================================
   6. FAQ ACCORDION
========================================================= */

function initFAQAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const header = item.querySelector(".faq-header");

    header.addEventListener("click", () => {
      const openItem = document.querySelector(".faq-item.active");

      if (openItem && openItem !== item) {
        openItem.classList.remove("active");
      }

      item.classList.toggle("active");
    });
  });
}


/* =========================================================
   7. FORM SUBMISSION
========================================================= */
function handleSubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);

  console.log("Form Submitted:", data);

  alert(
    "Thank you for your application! Our team will contact you shortly."
  );

  event.target.reset();
}

/* =========================================================
   8. SMOOTH SCROLL
========================================================= */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");

      // Prevent error if href is just "#" (common for dropdown triggers)
      if (href === "#") {
        e.preventDefault();
        return;
      }

      e.preventDefault();
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: "smooth" });

      // Only close if it's a real link, not a dropdown toggle
      document.querySelector(".nav-list")?.classList.remove("active");
      document.getElementById("mobile-menu")?.classList.remove("active");
    });
  });
}

/* =========================================================
   9. MOBILE MENU TOGGLE
========================================================= */
function initMobileMenu() {
  const menuToggle = document.getElementById("mobile-menu");
  const navList = document.querySelector(".nav-list");

  if (!menuToggle || !navList) return;

  menuToggle.addEventListener("click", () => {
    navList.classList.toggle("active");
    menuToggle.classList.toggle("active");
  });

  // Handle Dropdowns on Mobile
  const dropdowns = document.querySelectorAll(".dropdown > a");
  dropdowns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation(); // Good practice to stop bubbling

      const parent = btn.parentElement;
      // Close OTHER active dropdowns
      document.querySelectorAll(".dropdown.active").forEach((openDropdown) => {
        if (openDropdown !== parent) {
          openDropdown.classList.remove("active");
        }
      });

      // Toggle current
      parent.classList.toggle("active");
    });
  });

}
