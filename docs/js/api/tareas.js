// Tareas.
import { pedir } from "./cliente.js";

export const listarTareas = () => pedir("/tareas");
export const crearTarea = (titulo, fecha) => pedir("/tareas", { metodo: "POST", datos: { titulo, fecha } });
export const marcarTarea = (id, hecha) => pedir(`/tareas/${id}`, { metodo: "PATCH", datos: { hecha } });
export const borrarTarea = (id) => pedir(`/tareas/${id}`, { metodo: "DELETE" });
