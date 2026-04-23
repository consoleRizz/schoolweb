let menuBar = document.querySelector(".menu-btn");
let closeBar = document.querySelector(".close-btn");
let sideBar = document.querySelector(".sidebar");
menuBar.addEventListener("click", () => {
  sideBar.style.display = "flex";
});
closeBar.addEventListener("click", () => {
  sideBar.style.display = "none";
});
