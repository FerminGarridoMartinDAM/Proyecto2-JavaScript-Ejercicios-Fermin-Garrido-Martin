//2.1 Inserta dinamicamente en un html un div vacio con javascript.
const div = document.createElement("div");
document.body.appendChild(div);

//2.2 Inserta dinamicamente en un html un div que contenga una p con javascript.
const div2 = document.createElement("div"); //Aqui podria haberlo hecho con el div del primer ejercicio, pero era por hacerlo independiente.
const p = document.createElement("p");
p.textContent =
  "Pruebo a meterle texto al p para verlo mas claro con el LiveServer";
document.body.appendChild(div2); //Aqui podria haberlo hecho con el div del primer ejercicio, pero era por hacerlo independiente.
div2.appendChild(p);

/* 2.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un
	loop con javascript. */
//Voy a intentar hacerlo creando una funcion en vez de directamente con el bucle.
const div3 = document.createElement("div");
document.body.appendChild(div3);
function createElement(container, elementType, amount) {
  for (let i = 0; i < amount; i++) {
    const element = document.createElement(elementType);
    container.appendChild(element);
    element.textContent = "Parrafo numero: " + (i + 1); //Pruebo a meter texto para comprobarlo en LiveServer. pero si quiero reutilzarla no me sirve
  }
}
createElement(div3, "p", 6); //!!!! Importante , al darle el argumento del tipo de elemento escribirlo entre comillas!!
//!!! SI quisiera meterlo sin contenedor , en el body, escribir body.document, es decir todo lo que vaya delante de .appendchild()
//PD , esto de las funciones en JS esta bastante guapo.
/*  2.4 Inserta dinamicamente con javascript en un html una p con el
	texto 'Soy dinámico!'.
 */
const p4 = document.createElement("p");
document.body.appendChild(p4);
p4.textContent = "Soy dinámico!";

/*  2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'. */
const h2fnIH = document.querySelector(".fn-insert-here");
h2fnIH.textContent = "Wubba Lubba dub dub";

/* 2.6 Basandote en el siguiente array crea una lista ul > li con
los textos del array. */
const apps = ["Facebook", "Netflix", "Instagram", "Snapchat", "Twitter"];

function createUl(array) {
  const ul = document.createElement("ul");
  document.body.appendChild(ul);
  const h3UlTittle = document.createElement("h3"); //He probado a añadirle un titulo para usar el insertBefore y he probado con body.
  document.body.insertBefore(h3UlTittle, ul);
  h3UlTittle.textContent = "Titulo del ul";
  for (const element of array) {
    const li = document.createElement("li");
    ul.appendChild(li);
    li.textContent = element;
  }
}
createUl(apps);

/* 2.7 Elimina todos los nodos que tengan la clase .fn-remove-me */
//Hay que hacerlo con un bucle , para que vaya uno por uno borrando , porque no se puede borrar todos a la vez porque son una lista
const removeMe = document.querySelectorAll(".fn-remove-me"); //!!IMPORTANTE EL ALL si no solo coge el primero
for (const element of removeMe) {
  element.remove();
}

/* 2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div.
	Recuerda que no solo puedes insertar elementos con .appendChild. */
//No sabia si era entre los dos div que ya hay en el html o creando yo 2 mas, asi que he creado dos mas para que sea mas completo
const p8 = document.createElement("p");
const divP8 = document.createElement("div");
document.body.appendChild(divP8);
document.body.appendChild(divP8);
p8.textContent = "Parrafo entre los dos div ejercicio 8 ";

divP8.insertAdjacentElement("afterbegin", p8);

/* 2.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase
	.fn-insert-here  */

const divsInHere = document.querySelectorAll(".fn-insert-here");

for (const div of divsInHere) {
  const p9 = document.createElement("p");
  p9.textContent = "Voy dentro!";
  div.appendChild(p9);
}
//!!!! Lo he tenido que crear dentro del bucle, porque fuera solo creaba uno , porque cuando creas un nodo y lo mueves, solo puede estar en una posicion , por tanto aqui lo que haces es crearlo cada vez que lo necesites.  