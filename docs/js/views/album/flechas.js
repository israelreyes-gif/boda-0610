// Flechas a los lados de la foto en grande.
import { elemento } from "../../ui/dom.js";

export function flechas(mover) {
  const flecha = (clase, texto, nombre, paso) =>
    elemento("button", { type: "button", class: `flecha ${clase}`, "aria-label": nombre, onClick: () => mover(paso) }, texto);
  return [flecha("anterior", "‹", "Foto anterior", -1), flecha("siguiente", "›", "Foto siguiente", 1)];
}
