// Añade de una vez las tareas recomendadas que falten.
import { elemento } from "../../../ui/dom.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { mostrarError } from "../../../ui/mensajes/error.js";
import { cargarPlan } from "../../../api/tareas.js";

function resultado(n) {
  if (!n) return "Ya están todas las tareas del plan";
  return n === 1 ? "Se ha añadido 1 tarea" : `Se han añadido ${n} tareas`;
}

export function botonPlan(repintar) {
  const cargar = async (e) => {
    const boton = e.target;
    boton.disabled = true; // un solo toque
    try {
      notificar(resultado((await cargarPlan()).añadidas));
      repintar();
    } catch (error) {
      mostrarError(error.message);
      boton.disabled = false;
    }
  };
  return elemento("button", { class: "secundario", type: "button", onClick: cargar }, "Cargar plan sugerido");
}
