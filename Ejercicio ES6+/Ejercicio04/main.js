/* Ejercicio 4
4.1 Dado el siguiente array, utiliza .filter() para generar un nuevo array
con los valores que sean mayor que 18 */
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

const higher18 = ages.filter((element) => element > 18);

console.log("4.1 ", higher18);

/* 4.2 Dado el siguiente array, utiliza .filter() para generar un nuevo array
con los valores que sean par. */
const ages2 = [22, 14, 24, 55, 65, 21, 12, 13, 90];

const evenAges2 = ages2.filter((element) => element % 2 === 0);
console.log("4.2", evenAges2);

/* 4.3 Dado el siguiente array, utiliza .filter() para generar un nuevo array
con los streamers que tengan el gameMorePlayed = 'League of Legends'. */
const streamers = [
  { name: "Rubius", age: 32, gameMorePlayed: "Minecraft" },
  { name: "Ibai", age: 25, gameMorePlayed: "League of Legends" },
  { name: "Reven", age: 43, gameMorePlayed: "League of Legends" },
  { name: "AuronPlay", age: 33, gameMorePlayed: "Among Us" },
];

const lolMorePLayed = streamers.filter(
  (element) => element.gameMorePlayed === "League of Legends"
);
console.log("4.3", lolMorePLayed);

/* 4.4 Dado el siguiente array, utiliza .filter() para generar un nuevo array
con los streamers que incluyan el caracter 'u' en su propiedad .name. Recomendamos
usar la funcion .includes() para la comprobación. */
const streamers2 = [
  { name: "Rubius", age: 32, gameMorePlayed: "Minecraft" },
  { name: "Ibai", age: 25, gameMorePlayed: "League of Legends" },
  { name: "Reven", age: 43, gameMorePlayed: "League of Legends" },
  { name: "AuronPlay", age: 33, gameMorePlayed: "Among Us" },
];

const streamers2WithU = streamers2.filter((element) =>
  element.name.includes("u")
);
console.log("4.4", streamers2WithU);

/* 4.5 utiliza .filter() para generar un nuevo array con los streamers que incluyan
el caracter 'Legends' en su propiedad .gameMorePlayed. Recomendamos usar la funcion
.includes() para la comprobación.
Además, pon el valor de la propiedad .gameMorePlayed a MAYUSCULAS cuando
.age sea mayor que 35. */

const streamers3 = [
  { name: "Rubius", age: 32, gameMorePlayed: "Minecraft" },
  { name: "Ibai", age: 25, gameMorePlayed: "League of Legends" },
  { name: "Reven", age: 43, gameMorePlayed: "League of Legends" },
  { name: "AuronPlay", age: 33, gameMorePlayed: "Among Us" },
];

const streamers3LolOver35 = streamers3
  .filter((element) => element.gameMorePlayed === "League of Legends")
  .map((element) => {
    if (element.age > 35) {
      return { ...element, gameMorePlayed: element.gameMorePlayed.toUpperCase() };
    }
    return { ...element };
  });

console.log(streamers3LolOver35);
