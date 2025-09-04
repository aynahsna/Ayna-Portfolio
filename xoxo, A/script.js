let currentIndex = 0;

function showSlide(index) {
  const slides = document.querySelectorAll(".slide");
  if (index >= slides.length) currentIndex = 0;
  else if (index < 0) currentIndex = slides.length - 1;
  else currentIndex = index;

  slides.forEach((slide, i) => {
    slide.style.display = i === currentIndex ? "block" : "none";
  });
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

function prevSlide() {
  showSlide(currentIndex - 1);
}

// initialize
document.addEventListener("DOMContentLoaded", () => {
  showSlide(currentIndex);
});
