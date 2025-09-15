// ==========================
// Navigation Functions
// ==========================

// Redirect to category page from Hero button
function startQuiz() {
  window.location.href = "category.html"; 
}

// Redirect to quiz page with category parameter
function goToQuiz(category) {
  if (category) {
    window.location.href = `quiz.html?category=${encodeURIComponent(category)}`;
  }
}

// ==========================
// Mobile Menu Toggle
// ==========================
function toggleMenu() {
  const navMenu = document.querySelector("nav ul");
  if (navMenu) {
    navMenu.classList.toggle("show");
  }
}

// ==========================
// Floating Particles Effect
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  const particleContainer = document.getElementById("particles");
  if (!particleContainer) return; // Exit if no #particles on this page

  const colors = ["#00e6ac", "#00c8ff", "#ff6ec7", "#ffffff", "#80ffea"];
  const particleCount = 70; // Adjust for performance

  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement("div");
    p.classList.add("particle");

    // Random size
    const size = Math.random() * 8 + 4;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;

    // Random horizontal position
    p.style.left = `${Math.random() * 100}vw`;

    // Random color + glow
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.background = color;
    p.style.boxShadow = `0 0 ${Math.random() * 10 + 5}px ${color}`;

    // Random speed + delay
    p.style.animationDuration = `${Math.random() * 10 + 8}s`;
    p.style.animationDelay = `${Math.random() * 5}s`;

    particleContainer.appendChild(p);
  }
});
