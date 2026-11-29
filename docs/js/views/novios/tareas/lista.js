// La lista de tareas, con su contador.
import { elemento } from "../../../ui/dom.js";
import { filaTarea } from "../fila-tarea.js";
import { marcador } from "./marcador.js";
import { botonPlan } from "./boton-plan.js";

export function listaTareas({ tareas }, repintar) {
  return [
    tareas.length > 0 && marcador(tareas),
    elemento("a", { class: "boton", href: "#/novios/tareas/nueva" }, "+ Nueva tarea"),
    tareas.length
      ? elemento("ul", { class: "lista" }, tareas.map((t) => filaTarea(t, repintar)))
      : elemento("p", { class: "suave centro" }, "No hay tareas todavía."),
    botonPlan(repintar),
  ].filter(Boolean);
}
