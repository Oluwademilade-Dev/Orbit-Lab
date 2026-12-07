const homePage = document.querySelector(".home-page");

if (homePage) {
  window.requestAnimationFrame(() => {
    homePage.classList.add("is-loaded");
  });
} 