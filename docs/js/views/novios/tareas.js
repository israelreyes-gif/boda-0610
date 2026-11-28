// Apartado de tareas: alta y lista.
import { elemento } from "../../ui/dom.js";
import { campo } from "../../ui/campo.js";
import { formulario } from "../../ui/formulario.js";
import { listarTareas, crearTarea } from "../../api/tareas.js";
import { filaTarea } from "./fila-tarea.js";

export async function apartadoTareas({ repintar }) {
  const lista = await listarTareas();
  const alta = async ({ titulo, fecha }) => {
    await crearTarea(titulo, fecha);
    repintar();
  };
  return [
    formulario(
      "Añadir tarea",
      alta,
      campo("Tarea", { name: "titulo", required: true, maxlength: 120 }),
      campo("Fecha límite (opcional)", { name: "fecha", type: "date" }),
    ),
    lista.length
      ? elemento("ul", { class: "lista" }, lista.map((t) => filaTarea(t, repintar)))
      : elemento("p", { class: "suave centro" }, "No hay tareas todavía."),
  ];
}
