const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.querySelector(".cta-btn");
const splashContainer = document.querySelector(".splash-container");

let currentSlide = 0; // indeks slide, mulai dari 0

// Data teks tiap slide
const slidesText = [
  ["Jelajahi","Malang","dengan","Lensa","Nawasena"],
  ["Rasakan","Wisata","Malang","dengan","Pengalaman","Baru"],
  ["Pindai","Marker","untuk","Merasakan","Interaksi","3D"],
  ["Kumpulkan", "Point", "dan", "Dukung", "Wisata", "Berkelanjutan"]
];

function updateSlide(index) {
  // Tampilkan slide
  slides.forEach((slide, i) => {
    slide.style.display = i === index ? "block" : "none";

    if (i === index) {
      // Animasi teks
      const textElements = slide.querySelectorAll(".slide-text");
      textElements.forEach(el => {
        el.classList.remove("text-animate");
        void el.offsetWidth; // restart animasi
        el.classList.add("text-animate");
      });
    }
  });

  // Update teks
  const titleText = slides[index].querySelector("[class^='title-text']");
  const spans = titleText.querySelectorAll("span");
  slidesText[index].forEach((txt, i) => {
    if(spans[i]) spans[i].textContent = txt;
  });

  // Update dot
  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");

  // Update background
  const bg = slides[index].dataset.bg;
  splashContainer.style.backgroundImage = `url("${bg}")`;
  splashContainer.style.backgroundRepeat = "no-repeat";
  splashContainer.style.backgroundPosition = "center center";
  splashContainer.style.backgroundSize = "cover";

  // Update tombol
  if (index === slides.length - 1) {
    nextBtn.textContent = "Explore Sekarang!";
    nextBtn.onclick = () => {
      window.location.href = "halaman-baru.html";
    };
  } else {
    nextBtn.textContent = "Selanjutnya";
    nextBtn.onclick = () => {
      currentSlide = (currentSlide + 1) % slides.length;
      updateSlide(currentSlide);
    };
  }
}

// Event klik dot
dots.forEach(dot => {
  dot.addEventListener("click", () => {
    currentSlide = parseInt(dot.dataset.index);
    updateSlide(currentSlide);
  });
});

// Load pertama kali
updateSlide(currentSlide);