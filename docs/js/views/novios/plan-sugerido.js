// Tarjeta para cargar de una vez las tareas recomendadas.
import { elemento } from "../../ui/dom.js";
import { cargarPlan } from "../../api/tareas.js";
import { accion } from "./accion.js";

export function planSugerido(repintar) {
  const cargar = (e) => {
    e.target.disabled = true; // un solo toque
    accion(cargarPlan, repintar, "Plan cargado");
  };
  return elemento(
    "div",
    { class: "tarjeta plan" },
    elemento("p", { class: "fuerte" }, "Plan sugerido"),
    elemento("p", { class: "suave" }, "25 tareas con fecha, calculadas desde el día de la boda. Podéis cambiarlas o borrarlas."),
    elemento("button", { type: "button", onClick: cargar }, "Cargar plan sugerido"),
  );
}
