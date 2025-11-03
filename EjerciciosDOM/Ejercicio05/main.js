/* Ejercicio 5
Basandote en el array siguiente, crea una lista ul > li dinámicamente en el html
que imprima cada uno de los albums. Que tenga la apariencia de una web completa dentro de lo posible.
 */
const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

function createWeb(array) {
  //Header
  const header = document.createElement("header");
  document.body.appendChild(header);
  const h1 = document.createElement("h1");
  h1.textContent = "Pagina de Musica";
  header.appendChild(h1);
  //Main
  const main = document.createElement("main");
  document.body.appendChild(main);
  const div = document.createElement("div");
  div.id = "container"; // Lo he puesto pensando en que a los ul normalmente se le hace el modelo caja, pero no es necesario.
  main.appendChild(div);
  const h2 = document.createElement("h2");
  h2.textContent = "Albunes de musica";
  div.appendChild(h2);
  const ul = document.createElement("ul");
  div.appendChild(ul);
  //Insertamos los li
  for (const element of array) {
    const li = document.createElement("li");
    li.textContent = element;
    ul.appendChild(li);
  }
  //Footer
  const footer = document.createElement("footer");
  document.body.appendChild(footer);
  const p = document.createElement("p");
  p.textContent = "Copyright©️ Fermin Garrido Martin. Prometeo ThePower";
  footer.appendChild(p);
}
createWeb(albums);
