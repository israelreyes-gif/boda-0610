// Formulario para una tarea nueva.
import { elemento } from "../../ui/dom.js";
import { formulario } from "../../ui/formulario.js";
import { notificar } from "../../ui/mensajes/nota.js";
import { crearTarea } from "../../api/tareas.js";
import { camposTarea } from "./campos-tarea.js";

const LISTA = "#/novios/tareas";

export function nuevaTarea() {
  const guardar = async (datos) => {
    await crearTarea(datos);
    notificar("Tarea añadida");
    location.replace(LISTA); // "atrás" no vuelve al formulario ya enviado
  };
  return [
    elemento("h1", {}, "Nueva tarea"),
    formulario("Añadir tarea", guardar, ...camposTarea()),
    elemento("a", { class: "boton secundario", href: LISTA }, "Volver a la lista"),
  ];
}
