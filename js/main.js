document.addEventListener("DOMContentLoaded", function () {

  console.log("JS Loaded ✅");

  // ================= HERO SLIDER =================
const hero = document.querySelector(".hero");

const heroImages = [
  "assets/images/hero1.jpg",
  "assets/images/hero2.jpg",
  "assets/images/hero3.jpg"
];

let heroIndex = 0;

function changeHeroBackground() {
  if (!hero) return;

  // Direct switch (no opacity)
  hero.style.backgroundImage = `url(${heroImages[heroIndex]})`;

  heroIndex = (heroIndex + 1) % heroImages.length;
}

if (hero) {
  hero.style.backgroundImage = `url(${heroImages[0]})`;
  setInterval(changeHeroBackground, 4000);
}


  // ================= TESTIMONIAL SLIDER =================
  const testimonials = document.querySelectorAll(".testimonial");

  let tIndex = 0;

  function showTestimonial() {
    if (testimonials.length === 0) return;

    testimonials.forEach(t => t.classList.remove("active"));

    testimonials[tIndex].classList.add("active");

    tIndex = (tIndex + 1) % testimonials.length;
  }

  if (testimonials.length > 0) {
    showTestimonial(); // initial
    setInterval(showTestimonial, 3000);
  }


  // ================= CONTACT FORM =================
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      alert("Message sent successfully!");

      form.reset();
    });
  }

});