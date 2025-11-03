/* Ejercicio 7
7.1 Dado el siguiente javascript filtra los videojuegos por gender = 'RPG' usando
.filter() y usa .reduce() para conseguir la media de sus .score.
La función .find() también podría ayudarte para el contrar el genero 'RPG' en el
array .gender. */

const videogames = [
  { name: "Final Fantasy VII", genders: ["RPG"], score: 9.5 },
  { name: "Assasins Creed Valhalla", genders: ["Aventura", "RPG"], score: 4.5 },
  { name: "The Last of Us 2", genders: ["Acción", "Aventura"], score: 9.8 },
  { name: "Super Mario Bros", genders: ["Plataforma"], score: 8.5 },
  { name: "Genshin Impact", genders: ["RPG", "Aventura"], score: 7.5 },
  { name: "Legend of Zelda: Breath of the wild", genders: ["RPG"], score: 10 },
];

function rpgGamesAverageScore(array) {
  const rpgGames = array.filter((element) => element.genders.includes("RPG"));
  const rpgGamesTotalScore = rpgGames.reduce(
    (acc, curr) => acc + curr[`score`],
    0
  );
  const rpgGamesAverageScore = rpgGamesTotalScore / rpgGames.length;
  return rpgGamesAverageScore;
}

console.log(rpgGamesAverageScore(videogames));


//Voy a intentar hacer la funcion con una sola operacion .

function rpgGamesAverageScore2(array) {
    const rpgGamesAverageScore2 = array.filter((element) => element.genders.includes("RPG")).reduce((acc, curr) => acc + curr.score , 0) / array.filter((element) => element.genders.includes("RPG")).length;
    return rpgGamesAverageScore2
//Usar dos veces el filter es redundante podiamos nombrar una constante, pero era por hacer el ejercicio asi.

}

console.log(rpgGamesAverageScore2(videogames))
