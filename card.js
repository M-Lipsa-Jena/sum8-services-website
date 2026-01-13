// =================================================
// CARD SLIDER ELEMENTS
// =================================================
const track = document.getElementById("cardTrack");
const cards = document.querySelectorAll(".card");
const prev = document.querySelector(".arrow.left");
const next = document.querySelector(".arrow.right");


// =================================================
// SLIDER STATE VARIABLES
// =================================================
let index = 0;
let auto = true;
let timer;


// =================================================
// CALCULATE SLIDE WIDTH (CARD + GAP)
// =================================================
function getSlideWidth() {
  const card = cards[0];
  const styles = window.getComputedStyle(track);
  const gap = parseInt(styles.columnGap || styles.gap || 0);
  return card.offsetWidth + gap;
}


// =================================================
// UPDATE SLIDER POSITION
// =================================================
function update() {
  const slideWidth = getSlideWidth();
  track.style.transform = `translateX(-${index * slideWidth}px)`;
}


// =================================================
// NEXT SLIDE FUNCTION
// =================================================
function nextSlide() {
  index = (index + 1) % cards.length;
  update();
}


// =================================================
// PREVIOUS SLIDE FUNCTION
// =================================================
function prevSlide() {
  index = (index - 1 + cards.length) % cards.length;
  update();
}


// =================================================
// AUTO SLIDE START FUNCTION
// =================================================
function startAuto() {
  timer = setInterval(() => {
    if (auto) nextSlide();
  }, 3000);
}


// =================================================
// AUTO SLIDE STOP FUNCTION
// =================================================
function stopAuto() {
  auto = false;
  clearInterval(timer);
}


// =================================================
// NEXT BUTTON CLICK EVENT
// =================================================
next.addEventListener("click", () => {
  stopAuto();
  nextSlide();
});


// =================================================
// PREVIOUS BUTTON CLICK EVENT
// =================================================
prev.addEventListener("click", () => {
  stopAuto();
  prevSlide();
});


// =================================================
// TOUCH EVENT TO STOP AUTO SLIDE
// =================================================
track.addEventListener("touchstart", stopAuto);


// =================================================
// RESIZE FIX (VERY IMPORTANT)
// =================================================
window.addEventListener("resize", update);


// =================================================
// INITIALIZE SLIDER
// =================================================
update();
startAuto();


// =================================================
// FAQ SECTION TOGGLE LOGIC (UNCHANGED)
// =================================================
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const icon = btn.querySelector("span");

      item.classList.toggle("active");
      icon.textContent = item.classList.contains("active") ? "−" : "+";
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

const nav = document.getElementById("mainNav");
const navTop = nav.offsetTop;

window.addEventListener("scroll", () => {
  if (window.scrollY >= navTop) {
    nav.classList.add("sticky");
  } else {
    nav.classList.remove("sticky");
  }
});


