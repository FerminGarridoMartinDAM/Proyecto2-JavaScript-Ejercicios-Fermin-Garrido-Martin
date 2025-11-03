/* 2.1 Dado el siguiente array, crea una copia usando spread operators. */

const pointsList = [32, 54, 21, 64, 75, 43];
const pointsListCopied = [...pointsList];
console.log("2.1" , pointsListCopied);

/* 
2.2 Dado el siguiente objeto, crea una copia usando spread operators.*/
const toy = { name: "Bus laiyiar", date: "20-30-1995", color: "multicolor" };
const toyCopied = { ...toy };
console.log("2.2" , toyCopied);

/* 2.3 Dado los siguientes arrays, crea un nuevo array juntandolos usando
spread operatos. */
/* const pointsList = [32, 54, 21, 64, 75, 43]; es el mismo que en el ejercicio 2.1*/
const pointsList2 = [54, 87, 99, 65, 32];
const pointsListCombined = [...pointsList, ...pointsList2];
console.log("2.3" , pointsListCombined);

/* 2.4 Dado los siguientes objetos. Crea un nuevo objeto fusionando los dos
con spread operators. */
const toy2 = { name: "Bus laiyiar", date: "20-30-1995", color: "multicolor" };
const toyUpdate = { lights: "rgb", power: ["Volar like a dragon", "MoonWalk"] };
const toyCombined = { ...toy2, ...toyUpdate };
console.log("2.4" , toyCombined);   // En este ejercicio en consola del navegador cuando se expande lo imprimia en otro orden pero por lo visto es solo visual, porque los ordena algo asi como por orden alfanumerico.

/* 2.5 Dado el siguiente array. Crear una copia de él eliminando la posición 2
pero sin editar el array inicial. De nuevo, usando spread operatos. */
const colors = ["rojo", "azul", "amarillo", "verde", "naranja"];
const colorsCopied = [...colors];
colorsCopied.splice(2, 1);
console.log("2.5" , colorsCopied);
