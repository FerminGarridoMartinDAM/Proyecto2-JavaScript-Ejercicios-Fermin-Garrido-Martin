/* Ejercicio 5

Dado el siguiente javascript, utiliza .filter() para mostrar por consola
los streamers que incluyan la palabra introducida en el input. De esta forma, si
introduzco 'Ru' me deberia de mostrar solo el streamer 'Rubius'. Si
introduzco 'i', me deberia de mostrar el streamer 'Rubius' e 'Ibai'. */

const streamers = [
  { name: "Rubius", age: 32, gameMorePlayed: "Minecraft" },
  { name: "Ibai", age: 25, gameMorePlayed: "League of Legends" },
  { name: "Reven", age: 43, gameMorePlayed: "League of Legends" },
  { name: "AuronPlay", age: 33, gameMorePlayed: "Among Us" },
];

function findTheChar(char) {
  return streamers.filter((element) => element.name.includes(char));
}

console.log(findTheChar("u"))
//Todo Seria interesante insertar en la funcion alguna manera de convertir todos los name y todos los char a minusculas.



const input = document.querySelector(`[data-function="toFilterStreamers"]`);
input.placeholder = "Escribe aqui las letras a comparar.";

input.addEventListener("input" , function() {
    const search = input.value
    const resultado = findTheChar(search) // Aqui podria haberlo echo directamente findTheChar(input.value)
    console.log(resultado)
    //No me da lo que quiero, porque me genera un array cada vez que inserto una letra, con la funcion solo si me imprimia segun la letra(char) que le pusiera
})
