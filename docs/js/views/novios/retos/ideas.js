// Añade unos retos para no empezar de cero.
import { elemento } from "../../../ui/dom.js";
import { cargarIdeas } from "../../../api/retos.js";
import { accion } from "../accion.js";

export function botonIdeas(repintar) {
  const cargar = (e) => {
    e.target.disabled = true; // un solo toque
    accion(cargarIdeas, repintar);
  };
  return elemento("button", { class: "secundario", type: "button", onClick: cargar }, "Cargar 8 ideas");
}
