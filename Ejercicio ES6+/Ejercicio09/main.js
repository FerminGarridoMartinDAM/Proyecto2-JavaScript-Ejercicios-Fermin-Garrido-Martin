const API_URL_BASE = "https://pokeapi.co/api/v2/pokemon/";

/* sprites.front_shiny */
/* ".random-image" class de la img*/

/* 

fetch(API_URL_BASE).then((res) => res.json()).then((data) => console.log(data)) 
Lo mismo con diferente sintaxis.
*/
let randomNumber = Math.floor(Math.random() * 151) + 1;
const getPokemon = async () => {
  const res = await fetch(API_URL_BASE + randomNumber);
  const data = await res.json();
  renderPokemon(data); //Aqui le paso donde estan las fotos y el .front_shiny es mi foto favorita.
};

const renderPokemon = async (pokemon) => {
  const img = document.querySelector(".random-image");

  img.src = pokemon.sprites.front_shiny;
  const p = document.createElement("p")
  p.textContent = ("El Pokemon cargado es " + pokemon.name + "y esta en la pagina " + randomNumber);
    document.body.appendChild(p)
 
};

getPokemon();
