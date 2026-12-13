const toggle = document.querySelector(".toggle");
const menu = document.querySelector(".menu");
const icon = document.querySelector(".toggle i");

toggle.addEventListener("click", () => {
  menu.classList.toggle("active");

  icon.classList.toggle("bx-menu");
  icon.classList.toggle("bx-x");
});
