const places = ["Gondor", "Mordor", "Rivendel", "La Comarca", "Nümenor"];

const printHere = document.querySelector('[data-function="printHere"]');
if (printHere) {
  const ul = document.createElement("ul");
  places.forEach((place) => {
    const li = document.createElement("li");
    li.textContent = place;
    ul.appendChild(li);
  });
  printHere.appendChild(ul);
}

