/* 3.1 Dado el siguiente array, devuelve un array con sus nombres
utilizando .map(). */
const users = [
  { id: 1, name: "Abel" },
  { id: 2, name: "Julia" },
  { id: 3, name: "Pedro" },
  { id: 4, name: "Amanda" },
];

const usersNames = users.map((element) => element.name);
console.log(usersNames);

/* 3.2 Dado el siguiente array, devuelve una lista que contenga los valores
de la propiedad .name y cambia el nombre a 'Anacleto' en caso de que
empiece por 'A'. */
const users2 = [
  { id: 1, name: "Abel" },
  { id: 2, name: "Julia" },
  { id: 3, name: "Pedro" },
  { id: 4, name: "Amanda" },
];

const users2Names = users2.map((element) => {
  if (element.name.startsWith("A")) {
    return "Anacleto";
  } else {
    return element.name;
  }
});

/*Aqui con ternario mucho mas sencillo. 
 const users2Names = users2.map(element =>
  element.name.startsWith("A") ? "Anacleto" : element.name
); */

console.log(users2Names);

/* 3.3 Dado el siguiente array, devuelve una lista que contenga los valores
de la propiedad .name y añade al valor de .name el string ' (Visitado)'
cuando el valor de la propiedad isVisited = true. */
const cities = [
  { isVisited: true, name: "Tokyo" },
  { isVisited: false, name: "Madagascar" },
  { isVisited: true, name: "Amsterdam" },
  { isVisited: false, name: "Seul" },
];

const visitedCities = cities.map((element) => {
  if (element.isVisited) {
    return element.name + " (Visitado)";
  } else {
    return element.name;
  }
});
console.log(visitedCities);


//Yo esta es la que veo mas clara. Se hace la funcion tradicional primero y luego se crea la const con el map de la funcion.
/* function marcarVisitado(city) {
  if (city.isVisited) {
    return city.name + " (Visitado)";
  } else {
    return city.name;
  }
}

const visitedCities = cities.map(marcarVisitado);

console.log(visitedCities); */


//Esta es la misma pero con ternario, me gusta mucho tambien
/* function marcarVisitado(city) {
  return city.isVisited ? city.name + " (Visitado)" : city.name;
}
const visitedCities = cities.map(marcarVisitado); */


//La misma con Arrow
/* const marcarVisitado = (city) => 
  city.isVisited ? city.name + " (Visitado)" : city.name;

const visitedCities = cities.map(marcarVisitado);
console.log(visitedCities); */


// Y Aqui lo he hecho creando la constante con el map y la funcion directamente.
/* const visitedCities = cities.map(function (element) {                   
  if (element.isVisited) {
    return element.name + " (Visitado)";
  } else {
    return element.name;
  }
}); */


//Este es el ternario
/* const citiesVisited = cities.map(element =>
    element.isVisited ? element.name + "Visitado" : element.name
); */
