// Aktiv side i menyen
const current = window.location.pathname.split("/").pop();
document.querySelectorAll("nav a").forEach(link => {
  if (link.getAttribute("href") === current) {
    link.classList.add("active");
  }
});

// Fade-in effekt
document.body.style.opacity = "0";
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});
