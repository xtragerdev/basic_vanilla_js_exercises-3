const btnToClick = document.querySelector("#btnToClick");
btnToClick.addEventListener("click", (event) => {
  console.log("1.1 - Información del evento click:", event);
});

const inputFocus = document.querySelector(".focus");
inputFocus.addEventListener("focus", (event) => {
  console.log("1.2 - Valor del input al hacer focus:", event.target.value);
});

const inputValue = document.querySelector(".value");
inputValue.addEventListener("input", (event) => {
  console.log("1.3 - Valor del input:", event.target.value);
});

