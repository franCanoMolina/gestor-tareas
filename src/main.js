
import "./style.css";
import { estado } from "./estado.js";
import { contarPendientes } from "./tareas.js";

console.table(estado.tareas);

const h1 = document.querySelector("h1");
h1.textContent = "Gestor de tareas";
h1.classList.add("titulo");

const pendientes = contarPendientes(estado.tareas);
document.querySelector("#resumen").textContent = `Tienes ${pendientes} tareas pendientes`;

// getElementById recibe el id sin el signo #.
const lista = document.getElementById("lista");

for (const texto of ["Primera demo", "Segunda demo", "Tercera demo"]) {
  const li = document.createElement("li");
  li.classList.add("demo");
  li.textContent = texto;
  lista.append(li);
}

document.querySelectorAll("li.demo").forEach((li) => {
  li.textContent = `- ${li.textContent}`;
});

// getElementsByClassName recibe el nombre de clase sin punto.
const demos = document.getElementsByClassName("demo");

// La HTMLCollection no tiene forEach: TypeError: demos.forEach is not a function.
try {
  demos.forEach((li) => {
    li.textContent = `✓ ${li.textContent.slice(2)}`;
  });
} catch (error) {
  console.error(error);
}

// HTMLCollection es viva; el NodeList de querySelectorAll es estático.
Array.from(demos).forEach((li) => {
  li.textContent = li.textContent.replace(/^- /, "✓ ");
});

