const carousel = document.querySelector(".carousel");
const heroCarousel = document.querySelector(".hero");
const slides = carousel.querySelectorAll(".carousel__slide");
const heroSlides = heroCarousel.querySelectorAll(".hero__slide");
const controls = carousel.querySelector(".carousel__controls");
const btnPrev = controls.querySelector("#btnPrev");
const btnNext = controls.querySelector("#btnNext");
const liveRegion = carousel.querySelector(".live-region");

let slideIndex = 0;

function setSlides(newCurrent, setFocusHere = false, announceItem = false) {
  if (!slides || !liveRegion) return;
  newCurrent = Number(newCurrent);
  const slidesLength = slides.length;

  if (newCurrent >= slidesLength) newCurrent = 0;
  if (newCurrent < 0) newCurrent = slidesLength - 1;

  slides.forEach((slide, i) => {
    const isCurrent = i === newCurrent;
    slide.classList.toggle("current", isCurrent);
    slide.hidden = !isCurrent;
    slide.setAttribute("aria-hidden", String(!isCurrent));
  });

  heroSlides.forEach((slide, i) => {
    const isCurrent = i === newCurrent;
    slide.classList.toggle("current", isCurrent);
    slide.hidden = !isCurrent;
    slide.setAttribute("aria-hidden", String(!isCurrent));
  });

  if (announceItem) {
    liveRegion.textContent = `You are viewing slide ${newCurrent + 1} of ${slidesLength} — of our unmatched quality furnatures.`;
  }

  slideIndex = newCurrent;
}

function nextSlide(announceItem = false) {
  setSlides(slideIndex + 1, false, announceItem);
}

function prevSlide(announceItem = false) {
  setSlides(slideIndex - 1, false, announceItem);
}

btnNext?.addEventListener("click", () => {
  nextSlide(true);
});

btnPrev?.addEventListener("click", () => {
  prevSlide(true);
});

setSlides(0);
