//Ejercicio 4

/* 4.1 Añade un botón a tu html con el id btnToClick y en tu javascript añade el
evento click que ejecute un console log con la información del evento del click */

const btn = document.createElement("button");
btn.id = "btnToClick";
btn.textContent = "Click aqui";

document.body.appendChild(btn);

btn.addEventListener("click", (event) => {
  console.log("Información del evento:", event); // He visto que se llama event o e por convencion pero lo podemos llamar como queramos y ahora voy a poner una serie de propiedades de event que parecen interesantes
  /* event.target: El elemento HTML donde ocurrió el clic:	<button id="btnToClick">...</button>
event.type:	Tipo de evento:	"click"
event.clientX / event.clientY:	Posición del clic en la pantalla:	120, 415
event.timeStamp:	Cuándo ocurrió el evento:	4567.23 (ms desde que se cargó la página
Toddo esto nos lo da cuando le hacemos el console.log a event. 
*/
});
/* 
4.2 Añade un evento 'focus' que ejecute un console.log con el valor del input. */

const input = document.createElement("input");
input.type = "text";
input.value = "Focus aqui";
document.body.appendChild(input);

input.addEventListener("focus", () => {
  console.log(input.value);
});

/* 4.3 Añade un evento 'input' que ejecute un console.log con el valor del input. */

const input2 = document.createElement("input");
input2.type = "number";  // Habia puesto tipo button , pero el boton no cambia el valor cuando lo pulsas, por eso se llaman con el evento click! aqui con number o text cualquier char que metas se imprime en consola
input2.value = "Valor del input2";
document.body.appendChild(input2);

input2.addEventListener("input", () => {
  console.log(input2.value);
});
