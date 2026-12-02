import { alumnos, calcularMedia, contarAprobados } from "./notas.js";

export function renderNotas() {
  const lista = document.querySelector("#lista-notas");
  const resumen = document.querySelector("#resumen-notas");
  const contenedorTabla = document.querySelector("#tabla-notas");
  const ordenados = [...alumnos].sort((a, b) => b.nota - a.nota);

  lista.replaceChildren();

  for (const alumno of ordenados) {
    const li = document.createElement("li");
    li.textContent = `${alumno.nombre} — ${alumno.nota}`;
    li.classList.add(alumno.nota >= 5 ? "aprobado" : "suspenso");
    lista.append(li);
  }

  const tabla = document.createElement("table");
  const thead = document.createElement("thead");
  const filaCabecera = document.createElement("tr");

  for (const texto of ["Alumno", "Nota"]) {
    const th = document.createElement("th");
    th.textContent = texto;
    filaCabecera.append(th);
  }

  thead.append(filaCabecera);

  const tbody = document.createElement("tbody");
  for (const alumno of ordenados) {
    const fila = document.createElement("tr");
    const celdaNombre = document.createElement("td");
    const celdaNota = document.createElement("td");

    fila.classList.add(alumno.nota >= 5 ? "aprobado" : "suspenso");
    celdaNombre.textContent = alumno.nombre;
    celdaNota.textContent = String(alumno.nota);
    fila.append(celdaNombre, celdaNota);
    tbody.append(fila);
  }

  tabla.append(thead, tbody);
  contenedorTabla.replaceChildren(tabla);

  resumen.textContent = `Media: ${calcularMedia(alumnos)} · Aprobados: ${contarAprobados(alumnos)} de ${alumnos.length}`;
}
