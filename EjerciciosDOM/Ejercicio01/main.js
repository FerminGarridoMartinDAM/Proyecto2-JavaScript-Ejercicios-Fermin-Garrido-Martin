/* <!-- Ejercicio 1
Dado el siguiente HTML:
1.1 Usa querySelector para mostrar por consola el botón con la clase .showme

1.2 Usa querySelector para mostrar por consola el h1 con el id #pillado

1.3 Usa querySelector para mostrar por consola todos los p

1.4 Usa querySelector para mostrar por consola todos los elementos con
	la clase.pokemon

1.5 Usa querySelector para mostrar por consola todos los elementos con
el atributo data-function="testMe".

1.6 Usa querySelector para mostrar por consola el 3 personaje con el atributo
data-function="testMe".
 --> */

 //1.1
let classShowme = document.querySelector(".showme");
console.log(classShowme);
//1.2
let pillado = document.querySelector("#pillado");
console.log(pillado);
//1.3
let allP = document.querySelectorAll("p");
console.log(allP);
//1.4
let allPokemonClass = document.querySelectorAll(".pokemon");
console.log(allPokemonClass);
//1.5
let allTestMe = document.querySelectorAll("[data-function=testMe]");
console.log(allTestMe)
//1.6
let thirdTestMe = document.querySelectorAll("[data-function=testMe]")[2]; 
//!!!!!IMPORTANTE Aqui es querySelectorAll porque vas a pedirle que te seleccione del Array de todos los [data......] si le haces un query simple solo tiene una posicion y no se puede!
console.log(thirdTestMe)