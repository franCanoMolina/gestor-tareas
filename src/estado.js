/**
 * @typedef {Object} Tarea
 * @property {number} id
 * @property {string} texto
 * @property {boolean} completada
 */

/**
 * @typedef {Object} Estado
 * @property {Tarea[]} tareas
 * @property {"todas" | "pendientes" | "completadas"} filtro
 */

/** @type {Estado} */

export const estado = {
  tareas: [
    { id: 1, texto: "Instalar Node y Vite", completada: true },
    { id: 2, texto: "Crear el proyecto gestor-tareas", completada: false },
    { id: 3, texto: "Crear el repositorio en GitHub", completada: false },
    { id: 4, texto: "Subir el proyecto a GitHub", completada: false },
    { id: 5, texto: "Pintar la lista con DOM", completada: false },



  ],
  filtro: "todas",
};
