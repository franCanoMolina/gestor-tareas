
import "./style.css";
import { render } from "./dom.js";
import { renderNotas } from "./dom-notas.js";

render();
renderNotas();

/*
Reto 1 — predicción antes de ejecutar:
A: 0 0
B: 1 0
C: Gestor 1
D: null
Texto visible del li: <b>Nueva</b> (literal, no en negrita).

Comprobación:
A coincide: todavía no hay elementos con clase prueba.
B coincide: la HTMLCollection viva refleja el li añadido; la NodeList estática
no cambia después de su creación.
C coincide: innerHTML crea un elemento em, cuyo texto es Gestor.
D coincide: getElementById recibe el id sin #, así que devuelve null aquí.
El li muestra literalmente <b>Nueva</b> porque textContent no interpreta HTML.

Código del reto, conservado comentado para no ejecutarlo:
const lista = document.querySelector("#lista");

const vivos = document.getElementsByClassName("prueba");
const foto = document.querySelectorAll(".prueba");
console.log("A:", vivos.length, foto.length);

const li = document.createElement("li");
li.className = "prueba";
li.textContent = "<b>Nueva</b>";
lista.append(li);
console.log("B:", vivos.length, foto.length);

const h1 = document.querySelector("h1");
h1.innerHTML = "<em>Gestor</em>";
console.log("C:", h1.textContent, h1.children.length);

console.log("D:", document.getElementById("#lista"));
*/

