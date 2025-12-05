const emptyDiv = document.createElement("div");
document.body.appendChild(emptyDiv);
console.log("1.1 - Div vacío insertado:", emptyDiv);

const divWithP = document.createElement("div");
const pInside = document.createElement("p");
divWithP.appendChild(pInside);
document.body.appendChild(divWithP);
console.log("1.2 - Div con p insertado:", divWithP);

const divWith6P = document.createElement("div");
for (let i = 0; i < 6; i++) {
  const p = document.createElement("p");
  divWith6P.appendChild(p);
}
document.body.appendChild(divWith6P);
console.log("1.3 - Div con 6 p insertado:", divWith6P);

const dynamicP = document.createElement("p");
dynamicP.textContent = "Soy dinámico!";
document.body.appendChild(dynamicP);
console.log("1.4 - P con texto 'Soy dinámico!' insertado:", dynamicP);

const h2Insert = document.querySelector(".fn-insert-here");
h2Insert.textContent = "Wubba Lubba dub dub";
console.log("1.5 - Texto insertado en h2:", h2Insert);

const apps = ["Facebook", "Netflix", "Instagram", "Snapchat", "Twitter"];
const ul = document.createElement("ul");
apps.forEach((app) => {
  const li = document.createElement("li");
  li.textContent = app;
  ul.appendChild(li);
});
document.body.appendChild(ul);
console.log("1.6 - Lista ul > li creada:", ul);

const elementsToRemove = document.querySelectorAll(".fn-remove-me");
elementsToRemove.forEach((element) => {
  element.remove();
});
console.log("1.7 - Elementos con clase .fn-remove-me eliminados");

const allDivs = document.querySelectorAll("div");
if (allDivs.length >= 2) {
  const pBetween = document.createElement("p");
  pBetween.textContent = "Voy en medio!";
  allDivs[1].insertAdjacentElement("afterend", pBetween);
  console.log("1.8 - P insertado entre los dos primeros div:", pBetween);
}

const divsInsertHere = document.querySelectorAll(".fn-insert-here");
divsInsertHere.forEach((div) => {
  const pInside = document.createElement("p");
  pInside.textContent = "Voy dentro!";
  div.appendChild(pInside);
});
console.log("1.9 - P insertado en todos los div con clase .fn-insert-here");

