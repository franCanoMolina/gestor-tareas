import { estado } from "./estado.js";
import { contarCompletadas, contarPendientes } from "./tareas.js";

export function render() {
    const titulo = document.querySelector("h1");
    const resumen = document.querySelector("#resumen");

    // Síntoma: lista era null y replaceChildren fallaba. getElementById("#lista")
    // provoca eso porque este método recibe el id sin el signo #.
    const lista = document.querySelector("#lista");

    titulo.textContent = "Gestor de tareas";
    titulo.classList.add("titulo");

    // Síntoma: solo aparecía la última tarea. Vaciar dentro del bucle borraba
    // las tareas anteriores; por eso replaceChildren va antes del recorrido.
    lista.replaceChildren();

    for (const tarea of estado.tareas) {
        const li = document.createElement("li");
        li.textContent = tarea.texto;

        // Síntoma: todas las tareas aparecían completadas. La asignación
        // tarea.completada = true hacía verdadera la condición en cada vuelta.
        if (tarea.completada === true) {
            li.classList.add("completada");
        }

        lista.append(li);
    }

    const completadas = contarCompletadas(estado.tareas);
    const pendientes = contarPendientes(estado.tareas);
    // Síntoma: se mostraba el código de la función en vez de un número.
    // La versión rota interpolaba contarPendientes sin llamarla con las tareas.
    resumen.textContent = `${completadas} completadas · ${pendientes} pendientes`;
}