/* Ejercicio 6
6.1 Dado el siguiente array, haz una suma de todos las notas de los examenes de
los alumnos usando la función .reduce(). */

const exams = [
  { name: "Yuyu Cabeza Crack", score: 5 },
  { name: "Maria Aranda Jimenez", score: 1 },
  { name: "Cristóbal Martínez Lorenzo", score: 6 },
  { name: "Mercedez Regrera Brito", score: 7 },
  { name: "Pamela Anderson", score: 3 },
  { name: "Enrique Perez Lijó", score: 6 },
  { name: "Pedro Benitez Pacheco", score: 8 },
  { name: "Ayumi Hamasaki", score: 4 },
  { name: "Robert Kiyosaki", score: 2 },
  { name: "Keanu Reeves", score: 10 },
];
//Aqui el score no es necesario , pero lo he puesto por si los dos values son numbers, poder escoger la key que yo quiera.
const totalScore = exams.reduce((acc, curr) => acc + curr["score"], 0); //Se puede atacar curr.score tambien
console.log(totalScore);
// Lo voy a hacer usando una funcion que pueda reutilizar;

function addValues(array, key) {
  return array.reduce((acc, curr) => acc + curr[key], 0);
}

console.log(addValues(exams, "score"));

/* 6.2 Dado el mismo array, haz una suma de todos las notas de los examenes de los
alumnos que esten aprobados usando la función .reduce(). */

function addAprovedValues(array, key) {
  const aproved = array.filter((object) => object[key] >= 5);
  return aproved.reduce((acc, curr) => acc + curr[key], 0);
}

console.log(addAprovedValues(exams, "score"));

/* 6.3 Dado el mismo array, haz la media de las notas de todos los examenes .reduce(). */

function addValuesAndAverage(array, key) {
  const totalValue = array.reduce((acc, curr) => acc + curr[key], 0);
  const average = totalValue / array.length;
  return average;
}


console.log(addValuesAndAverage(exams , "score"))


// Voy a probar a hacer otra de la media con los aprovados

function addAprovedValuesAndAverage(array, key) {
  const aproved = array.filter((object) => object[key] >= 5);
const totalValueAproved = aproved.reduce((acc, curr) => acc + curr[key], 0);
    const averageAproved = totalValueAproved/aproved.length
    return averageAproved
}

console.log(addAprovedValuesAndAverage(exams , "score"))



//!!!NOTA: Me entero mucho mejor haciendo funciones, intentar repasar todos los ejercicios añadiendole funciones.