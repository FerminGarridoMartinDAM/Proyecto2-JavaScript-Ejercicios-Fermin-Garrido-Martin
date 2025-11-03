/* 1.1 Basandote en el array siguiente, crea una lista ul > li
dinámicamente en el html que imprima cada uno de los paises.
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela']; */

const countries = ["Japón", "Nicaragua", "Suiza", "Australia", "Venezuela"];

function createUl(array) {
  const ul = document.createElement("ul");
  document.body.appendChild(ul);

  for (const element of array) {
    const li = document.createElement("li");
    li.textContent = element;
    ul.appendChild(li);
  }
}
createUl(countries);

/* 1.2 Elimina el elemento que tenga la clase .fn-remove-me. */
const elementCLassFnRemove = document.querySelector(".fn-remove-me");
elementCLassFnRemove.remove();

/* 1.3 Utiliza el array para crear dinamicamente una lista ul > li de elementos
en el div de html con el atributo data-function="printHere".
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola']; */
const cars = ["Mazda 6", "Ford fiesta", "Audi A4", "Toyota corola"];
function createUlinDiv(array) {
  const ul = document.createElement("ul");
  document.body.appendChild(ul);
  const divData = document.querySelector(`[data-function="printHere"]`);
  for (const element of array) {
    const li = document.createElement("li");
    li.textContent = element;
    ul.appendChild(li);
  }
  divData.appendChild(ul);
}
createUlinDiv(cars);

/*  1.4 Crea dinamicamente en el html una serie de divs que contenga un elemento
h4 para el titulo y otro elemento img para la imagen. */

//crear constante para div , para h4 y para img; añadirle nombre al h4 igual a title(h4.textcontent = element.title) y el src de la imagen igual imgUrl (img.src = element.imgUrl) y luego añadirlas al div. !!! Importante hacerlo dentro del bucle, sino solo crearemos una e iremos cambiandole el valor

const countries2 = [
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=1" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=2" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=3" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=4" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=5" },
];
function createDivsWithH4AndImg(array) {
  for (const element of array) {
    const div = document.createElement("div");
    const h4 = document.createElement("h4");
    h4.textContent = element.title;
    const img = document.createElement("img");
    img.src = element.imgUrl;
    //Constantes creadas
    document.body.appendChild(div);
    div.appendChild(h4);
    div.appendChild(img);
  }
}
createDivsWithH4AndImg(countries2);

/* 1.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último
elemento de la serie de divs.
 */
// Como las constantes las cree dentro de una funcion no puedo usarlas fueras, por lo que voy a clonar aqui la funcion y le añado la nueva funcionalidad.

function createDivsWithElementsAndRemovableButton(array) {
  for (const element of array) {
    const div = document.createElement("div");
    const h4 = document.createElement("h4");
    h4.textContent = element.title;
    const img = document.createElement("img");
    img.src = element.imgUrl;
    //Constantes creadas
    document.body.appendChild(div);
    div.appendChild(h4);
    div.appendChild(img);
    const button = document.createElement("button"); //Este sobra lo podia haber hecho directamente llamandolo deleteButton, pero queria hacer una const para crear button y otra para botton de borrar, solo por probar.
    const deleteButton = button;
    div.appendChild(deleteButton);
    deleteButton.textContent = "Boton para borrar";
    deleteButton.addEventListener("click", () => {
      div.lastElementChild.remove(); // El boton esta dentro del Div y  en este caso nos va a borrar el boton porque es el ultimo elemento , podriamos cambiar la posicion del boton, hacer un boton fuera del div o poner el boton en la primera posicion del div, pero asi esta bien y facil para ver el efecto, si lo pusieramos en otra posicion es interesante porque borra el ultimo elemento siempre , por lo que podemos vaciar el div entero, es mas lo voy a hacer para verlo.
    });
  }
}
createDivsWithElementsAndRemovableButton(countries2);

//1.5.1 Parte 2 con el boton fuera del div para que nos borre los elementos del div
function createDivsWithRemovableElements(array) {
  for (const element of array) {
    //const y atributos
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Boton para borrar";
    const div = document.createElement("div");
    const h4 = document.createElement("h4");
    h4.textContent = element.title;
    const img = document.createElement("img");
    img.src = element.imgUrl;
    //Posiciones

    document.body.appendChild(div);
    document.body.appendChild(deleteButton);
    div.appendChild(h4);
    div.appendChild(img);
    //Event
    deleteButton.addEventListener("click", () => {
      if (div.children.length === 0) {
        deleteButton.remove();
      } else {
        div.lastElementChild.remove();
      }
    });
  }
} //Esto ha sido un poco follon por poner el boton fuera del div , si hiciera el boton como el primer hijo del div directamente se borraria cuando sea el ultimo que quede. Lo hago en el siguiente asi

createDivsWithRemovableElements(countries2);

//Boton dentro del div
function createDivsWithRemovableElements2(array) {
  for (const element of array) {
    //const y atributos
    const div = document.createElement("div");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Boton para borrar";
    const h4 = document.createElement("h4");
    h4.textContent = element.title;
    const img = document.createElement("img");
    img.src = element.imgUrl;
    //Posiciones

    document.body.appendChild(div);
    div.appendChild(deleteButton);
    div.appendChild(h4);
    div.appendChild(img);
    //Event
    deleteButton.addEventListener("click", () => {
      div.lastElementChild.remove();
    });
  }
}

createDivsWithRemovableElements2(countries2);

//Ahora con un solo boton
function createDivsWithRemovableElements1Button(array) {
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Borrar ultimo elemento del ultimo divs";
  document.body.appendChild(deleteButton);

  for (const element of array) {
    //const y atributos
    const div = document.createElement("div");
    div.className = "Only1Button";
    const h4 = document.createElement("h4");
    h4.textContent = element.title;
    const img = document.createElement("img");
    img.src = element.imgUrl;
    //Posiciones
    document.body.appendChild(div);
    div.appendChild(h4);
    div.appendChild(img);
  }

  let divs1button = document.querySelectorAll(".Only1Button"); //Aqui hemos creado un array de los divs para poder recorrerlos con un bucle y asi poder ir eliminando los elementos desde el final.
  deleteButton.addEventListener("click", () => {
    //Vamos a hacer un for tradicional para empezar desde el final.
    //con let i = divs1button.length - 1 // ya el valor de length empieza por 1 pero la posicion de los arrays es 0
    for (let i = divs1button.length - 1; i >= 0; i--) {
      const div = divs1button[i];
      //!!Este if hace que pase al siguiente div, porque si no cuando estamos borrando elementos y no hay mas se para el bucle porque daria lastElementChild = null
      if (div.lastElementChild) {
        div.lastElementChild.remove();
        break; 
        /* Importante , si no se pone break va a borrar todos los ultimos elementos de todos los div, aqui cuando borra uno para. */
      }
      //Aqui encontre un metodo alternativo muy interesante
      // . ? significa que solo si existe , es mucho mejor para comprobar
      /* div.lastElementChild?.remove();
      break; */
    }
  });
}

createDivsWithRemovableElements1Button(countries2);

//!!PD Perdon Antonio por el follon! pero luego uso los ejercicios como guia cuando me surgen problemas

/* 1.6 Basandote en el ejercicio anterior. Crea un botón para cada uno de los
divs que elimine ese mismo elemento del html. */
//Este ya lo tenia hecho en el anterior :D

function createDivsWithRemovableElements3(array) {
  for (const element of array) {
    //const y atributos
    const div = document.createElement("div");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Boton para borrar";
    const h4 = document.createElement("h4");
    h4.textContent = element.title;
    const img = document.createElement("img");
    img.src = element.imgUrl;
    //Posiciones

    document.body.appendChild(div);
    div.appendChild(deleteButton);
    div.appendChild(h4);
    div.appendChild(img);
    //Event
    deleteButton.addEventListener("click", () => {
      div.lastElementChild.remove();
    });
  }
}

createDivsWithRemovableElements3(countries2);