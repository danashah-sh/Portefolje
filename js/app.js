document.addEventListener("DOMContentLoaded", () => {
  loadHome();
});
document.addEventListener("DOMContentLoaded", () => {
  const text = document.querySelector(".text");
  const pic = document.querySelector(".profile-pic");

  text.style.opacity = "0";
  pic.style.opacity = "0";

  setTimeout(() => {
    text.style.transition = "all 1s ease";
    text.style.opacity = "1";
    text.style.transform = "translateY(0)";
  }, 200);

  setTimeout(() => {
    pic.style.transition = "all 1s ease";
    pic.style.opacity = "1";
    pic.style.transform = "translateY(0)";
  }, 500);
});
const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "scale(1.05)";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
  });
});
window.addEventListener("scroll", () => {
  const pic = document.querySelector(".profile-pic img");
  let offset = window.scrollY;
  pic.style.transform = `translateY(${offset * 0.1}px)`;
});
