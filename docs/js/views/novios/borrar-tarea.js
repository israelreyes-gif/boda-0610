// Borrar una tarea.
import { elemento } from "../../ui/dom.js";
import { preguntar } from "../../ui/mensajes/advertencia.js";
import { mostrarError } from "../../ui/mensajes/error.js";
import { notificar } from "../../ui/mensajes/nota.js";
import { borrarTarea } from "../../api/tareas.js";

export function botonBorrarTarea({ id, titulo }, volverA) {
  const borrar = async () => {
    if (!(await preguntar("¿Borrar esta tarea?", `«${titulo}»`, "Borrar"))) return;
    try {
      await borrarTarea(id);
      notificar("Tarea borrada");
      location.hash = volverA;
    } catch (e) {
      mostrarError(e.message);
    }
  };
  return elemento("button", { class: "texto-rojo", type: "button", onClick: borrar }, "Borrar tarea");
}
