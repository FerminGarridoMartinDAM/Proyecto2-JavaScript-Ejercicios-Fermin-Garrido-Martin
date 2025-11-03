/* Ejercicio 8
Accederemos a los datos de una API pública de Game Of Thrones, queremos un select con todos los nombres de los personajes para que cuando un usuario seleccione un nombre salga su imagen en el medio de la página, algo así:

Para obtener los datos con los que jugar necesitaremos estudiar la documentación de la API y buscar la url necesaria para los datos que queramos, para este paso os pedimos que de verdad os esforcéis buscándola en la documentación, queremos la url que me traiga los datos de todos los personajes de GOT, sin embargo, en la slide siguiente tendréis la url directa de esos datos.

URL de la documentación (para que indaguéis): https://thronesapi.com/

Esta sería la URL final (la que deberéis utilizar para vuestra petición):

https://thronesapi.com/api/v2/Characters */




/* 
Estas dos funciones las copie de los apuntes, pero creo que funcionan para catchear el error , lo voy a hacer con la forma que hizo Antonio que parecia  mucho mas sencilla. La voy a hacer en la seccion peticio para no sobrecargar mas esta pagina.
const peticion = async () => {
    try {
        const respuesta = await nuestraPromesa; 

    }catch(error){

    }
    
}


/* async function peticion2 (params) { 
    try {

    } catch (error){}
    
} */ 


    /* const fetchApiGameOfThrones = fetch("https://thronesapi.com/api/v2/Characters");

 fetchApiGameOfThrones .then((respuesta) => respuesta.json())
  .then((respuestajson) => console.log(respuestajson))
  .catch((respuestaerror) => console.log(respuestaerror,"Esto da error.")); 
  Esta es la otra forma de llamar a la Api pero e queda mas clara la siguiente forma que explico  Antonio.*/

  const API_URL = "https://thronesapi.com/api/v2/Characters"

const peticionApiGameOfThrones = async () => {
  const awaitFetchApiGameOfThrones = await fetch(API_URL);
  const respuestaJason = await awaitFetchApiGameOfThrones.json();
  console.log(respuestaJason);
  //Aqui voy a hacer lo que nos enseño Antonio de combinar dos funciones.
  render(respuestaJason);
};

const render = (charachters) => {
    const select = document.querySelector("#character-list")
    const img = document.querySelector(".character-image")
  for (const charachter of charachters) {
    const option = document.createElement("option")
    option.textContent = charachter.fullName
    option.value = charachter.imageUrl
    select.appendChild(option)  }

  select.addEventListener("change", () => {
    const imageUrl = select.value;
    img.src = imageUrl;
  });
};


peticionApiGameOfThrones();

