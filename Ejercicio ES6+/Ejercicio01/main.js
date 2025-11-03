/* Ejercicio 1
1.1 En base al siguiente javascript, crea variables en base a las propiedades
del objeto usando object destructuring e imprimelas por consola. Cuidado,
no hace falta hacer destructuring del array, solo del objeto. */
const game = {
  title: "The Last of Us 2",
  gender: ["action", "zombie", "survival"],
  year: 2020,
};
const { title, gender, year } = game;
console.log(title, gender, year);
//Voy a intentar destructuring con el array tambien.
/* const { title:title2 , gender:gender2:[genero1, genero2, genero3], year:year2} = game; */ //Me daba fallo porque queria desctructurar y renombrar gender a la vez y no se puede.

const game2 = {
  title: "The Last of Us 3",
  gender2: ["action", "zombie", "survival"],
  year2: 2024,
};
const {
  title2,
  gender2: [genero1, genero2, genero3],
  year2,
} = game2;
/* console.log(title2, gender2, year2); */ //!!INTERESANTE No me deja imprimar gender 2 como array porque lo he destructurado por lo que si quiero usarlo de las dos maneras , mas interesante primero destructurarlo a el del objeto y luego el array de el.
console.log(title, genero1, genero2, genero3, year2);
/* 
1.2 En base al siguiente javascript, usa destructuring para crear 3 variables
llamadas fruit1, fruit2 y fruit3, con los valores del array. Posteriormente
imprimelo por consola. */

const fruits = ["Banana", "Strawberry", "Orange"];

const [fruit1, fruit2, fruit3] = fruits;
console.log(fruit1);
console.log(fruit2);
console.log(fruit3);

/* 1.3 En base al siguiente javascript, usa destructuring para crear 2
variables igualandolo a la función e imprimiendolo por consola.
 */
const animalFunction = () => {
  return { name: "Bengal Tiger", race: "Tiger" };
};

const animalFunctionES5 = function (name, race) {
  console.log("name: " + name);
  console.log("race: " + race);
  return { name, race };
};
animalFunctionES5("Bengal Tiger", "Tiger");

//Aqui la he pasado a la concatenacion moderna para ir practicando
/* const animalFunctionES6 = (name , race) => {
    console.log(`name:${name}`)
    console.log(`race${race}`)
    return {name , race }
}; */

/* 1.4 En base al siguiente javascript, usa destructuring para crear las
variables name y itv con sus respectivos valores. Posteriormente crea
3 variables usando igualmente el destructuring para cada uno de los años
y comprueba que todo esta bien imprimiendolo. */

const car = { name: "Mazda 6", itv: [2015, 2011, 2020] };


const {name , itv} = car
console.log(name, itv);

const {itv:[itv1, itv2, itv3]} = car //Aqui funcionan tanto este como el anterior porque como he visto en el ejercicio 1 he destructurado por capas.
//Tambien podia ser 
/* const [itv1, itv2, itv3] = itv */

console.log(itv1, itv2, itv3)

