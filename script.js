// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Scroll animation for elements
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeInUp 1s ease forwards";
    }
  });
}, observerOptions);

// All cards and sections
document
  .querySelectorAll(".problem-card, .solution-card, .stat-card, .canvas-block")
  .forEach((el) => {
    observer.observe(el);
  });

// Interactive behavior to stats
const statNumbers = document.querySelectorAll(".stat-number");
const animateNumbers = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const target = entry.target;
      const text = target.textContent;
      if (text.includes("%") || text.includes("M") || text.includes("Cr")) {
        target.style.transform = "scale(1.1)";
        setTimeout(() => {
          target.style.transform = "scale(1)";
        }, 300);
      }
    }
  });
};

const numberObserver = new IntersectionObserver(
  animateNumbers,
  observerOptions
);
statNumbers.forEach((stat) => numberObserver.observe(stat));

// Hover effects to problem cards
document.querySelectorAll(".problem-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.borderLeftColor = "#4ecdc4";
  });

  card.addEventListener("mouseleave", function () {
    this.style.borderLeftColor = "#ff6b6b";
  });
});
