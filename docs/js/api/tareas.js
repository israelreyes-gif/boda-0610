// Tareas.
import { pedir } from "./cliente.js";

export const listarTareas = () => pedir("/tareas");
export const crearTarea = (titulo, fecha) => pedir("/tareas", { metodo: "POST", datos: { titulo, fecha } });
export const cargarPlan = () => pedir("/tareas/plan", { metodo: "POST" });
export const marcarTarea = (id, hecha) => pedir(`/tareas/${id}`, { metodo: "PATCH", datos: { hecha } });
export const guardarTarea = (id, datos) => pedir(`/tareas/${id}`, { metodo: "PUT", datos });
export const borrarTarea = (id) => pedir(`/tareas/${id}`, { metodo: "DELETE" });
