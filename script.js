const menu = document.querySelector(".menu");
const h1 = document.querySelector("h1");
const nav = document.querySelector("nav");

menu.addEventListener("click", (e) => {
  if (nav.style.display == "none") {
    nav.style.display = "flex";
    nav.style.animationDelay = '5s';
  } else {
    nav.style.display = "none";
  }
});
