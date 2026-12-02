import { estado } from "./estado.js";
import { contarCompletadas, contarPendientes } from "./tareas.js";

export function render() {
    const titulo = document.querySelector("h1");
    const resumen = document.querySelector("#resumen");
    const lista = document.querySelector("#lista");

    titulo.textContent = "Gestor de tareas";
    titulo.classList.add("titulo");

    // 1. Vaciamos la lista para repintar desde cero
    lista.replaceChildren();

    // 2. Iteramos sobre los datos y generamos los nodos correspondientes
    for (const tarea of estado.tareas) {
        const li = document.createElement("li");
        li.textContent = tarea.texto;

        if (tarea.completada) {
            li.classList.add("completada");
        }

        lista.append(li);
    }

    const completadas = contarCompletadas(estado.tareas);
    const pendientes = contarPendientes(estado.tareas);
    resumen.textContent = `${completadas} completadas · ${pendientes} pendientes`;
}