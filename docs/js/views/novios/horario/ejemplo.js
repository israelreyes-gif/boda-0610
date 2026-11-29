// Rellena un horario de ejemplo para no empezar de cero.
import { elemento } from "../../../ui/dom.js";
import { cargarEjemplo } from "../../../api/horario.js";
import { accion } from "../accion.js";

export function botonEjemplo(repintar) {
  const cargar = (e) => {
    e.target.disabled = true; // un solo toque
    accion(cargarEjemplo, repintar);
  };
  return elemento("button", { class: "secundario", type: "button", onClick: cargar }, "Cargar horario de ejemplo");
}
