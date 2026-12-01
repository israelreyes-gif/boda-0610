// El sobre con su sello. Recién enviado, se cierra a la vista.
import { elemento } from "../../ui/dom.js";
import { sello } from "./sello.js";

let porAnimar = false;
export const animarSobre = () => (porAnimar = true);

export function sobre(detalles) {
  const clase = porAnimar ? "sobre cerrando" : "sobre";
  porAnimar = false; // solo la primera vez
  return elemento("div", { class: clase, "aria-hidden": "true" }, elemento("i", {}), sello(detalles));
}
