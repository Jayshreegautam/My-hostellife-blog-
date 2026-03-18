// Button click message
function showMessage() {
  document.getElementById("message").innerText =
    "Hostel life is not just a place, it's an emotion ❤️";
}


// Smooth scroll effect (optional future use)
document.querySelectorAll("a").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    if (this.getAttribute("href").startsWith("#")) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href"))
        .scrollIntoView({ behavior: "smooth" });
    }
  });
});


// Fade-in animation on scroll
window.addEventListener("scroll", function () {
  const elements = document.querySelectorAll(".container p, .highlight");

  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.2;

    if (position < screenPosition) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
});


// Initial style for animation
window.onload = function () {
  const elements = document.querySelectorAll(".container p, .highlight");

  elements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease";
  });
};