// Apartado de tareas: plan sugerido, alta y lista.
import { elemento } from "../../ui/dom.js";
import { campo } from "../../ui/campo.js";
import { formulario } from "../../ui/formulario.js";
import { listarTareas, crearTarea } from "../../api/tareas.js";
import { filaTarea } from "./fila-tarea.js";
import { planSugerido } from "./plan-sugerido.js";

export async function apartadoTareas({ repintar }) {
  const { tareas, planCargado } = await listarTareas();
  const alta = async ({ titulo, fecha }) => {
    await crearTarea(titulo, fecha);
    repintar();
  };
  return [
    !planCargado && planSugerido(repintar),
    formulario(
      "Añadir tarea",
      alta,
      campo("Tarea", { name: "titulo", required: true, maxlength: 120 }),
      campo("Fecha límite (opcional)", { name: "fecha", type: "date" }),
    ),
    tareas.length
      ? elemento("ul", { class: "lista" }, tareas.map((t) => filaTarea(t, repintar)))
      : elemento("p", { class: "suave centro" }, "No hay tareas todavía."),
  ].filter(Boolean);
}
