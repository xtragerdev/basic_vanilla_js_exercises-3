const countries = ["Japón", "Nicaragua", "Suiza", "Australia", "Venezuela"];

const ulCountries = document.createElement("ul");
countries.forEach((country) => {
  const li = document.createElement("li");
  li.textContent = country;
  ulCountries.appendChild(li);
});
document.body.appendChild(ulCountries);
console.log("1.1 - Lista de países creada:", ulCountries);

const removeMe = document.querySelector(".fn-remove-me");
if (removeMe) {
  removeMe.remove();
  console.log("1.2 - Elemento con clase .fn-remove-me eliminado");
}

const cars = ["Mazda 6", "Ford fiesta", "Audi A4", "Toyota corola"];

const printHere = document.querySelector('[data-function="printHere"]');
if (printHere) {
  const ulCars = document.createElement("ul");
  cars.forEach((car) => {
    const li = document.createElement("li");
    li.textContent = car;
    ulCars.appendChild(li);
  });
  printHere.appendChild(ulCars);
  console.log("1.3 - Lista de coches creada en div con data-function:", ulCars);
}

const countriesWithImages = [
  {
    title: "Random title",
    imgUrl: "https://picsum.photos/300/200?random=1",
  },
  {
    title: "Random title",
    imgUrl: "https://picsum.photos/300/200?random=2",
  },
  {
    title: "Random title",
    imgUrl: "https://picsum.photos/300/200?random=3",
  },
  {
    title: "Random title",
    imgUrl: "https://picsum.photos/300/200?random=4",
  },
  {
    title: "Random title",
    imgUrl: "https://picsum.photos/300/200?random=5",
  },
];

countriesWithImages.forEach((country) => {
  const div = document.createElement("div");
  const h4 = document.createElement("h4");
  h4.textContent = country.title;
  const img = document.createElement("img");
  img.src = country.imgUrl;
  img.alt = country.title;
  div.appendChild(h4);
  div.appendChild(img);
  document.body.appendChild(div);
});
console.log("1.4 - Divs con h4 e img creados");

const removeLastButton = document.createElement("button");
removeLastButton.textContent = "Eliminar último elemento";
removeLastButton.addEventListener("click", () => {
  const allDivs = document.querySelectorAll("div");
  const divsWithImages = Array.from(allDivs).filter((div) => {
    return div.querySelector("h4") && div.querySelector("img");
  });
  if (divsWithImages.length > 0) {
    divsWithImages[divsWithImages.length - 1].remove();
    console.log("1.5 - Último div eliminado");
  }
});
document.body.appendChild(removeLastButton);

const allDivsWithContent = document.querySelectorAll("div");
allDivsWithContent.forEach((div) => {
  if (div.querySelector("h4") && div.querySelector("img")) {
    const removeButton = document.createElement("button");
    removeButton.textContent = "Eliminar este elemento";
    removeButton.addEventListener("click", () => {
      div.remove();
      console.log("1.6 - Div eliminado");
    });
    div.appendChild(removeButton);
  }
});
console.log("1.6 - Botones de eliminación agregados a cada div");

