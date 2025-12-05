const buttonShowme = document.querySelector(".showme");
console.log("1.1 - Botón con clase .showme:", buttonShowme);

const h1Pillado = document.querySelector("#pillado");
console.log("1.2 - H1 con id #pillado:", h1Pillado);

const allP = document.querySelectorAll("p");
console.log("1.3 - Todos los elementos p:", allP);

const allPokemon = document.querySelectorAll(".pokemon");
console.log("1.4 - Todos los elementos con clase .pokemon:", allPokemon);

const allTestMe = document.querySelectorAll('[data-function="testMe"]');
console.log("1.5 - Todos los elementos con data-function='testMe':", allTestMe);

const thirdTestMe = document.querySelectorAll('[data-function="testMe"]')[2];
console.log("1.6 - El 3er personaje con data-function='testMe':", thirdTestMe);

