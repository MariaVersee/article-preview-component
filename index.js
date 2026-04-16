const share = document.querySelector(".share");
const containerElem = document.querySelector(".container-2");

share.addEventListener("click", () => {
  containerElem.classList.toggle("hidden");
});
