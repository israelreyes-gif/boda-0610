// Nota corta en la parte de abajo. Se quita sola.
import { elemento } from "../dom.js";
import { dibujo } from "./dibujo.js";

let temporizador;

// Con "popover" la nota queda por encima de la foto en grande.
function alFrente(caja, visible) {
  if (!caja.showPopover) return;
  if (caja.matches(":popover-open")) caja.hidePopover();
  if (visible) caja.showPopover();
}

export function notificar(texto) {
  const caja = document.getElementById("aviso");
  caja.replaceChildren(dibujo("nota"), elemento("span", {}, texto));
  alFrente(caja, true);
  clearTimeout(temporizador);
  temporizador = setTimeout(() => {
    alFrente(caja, false);
    caja.replaceChildren();
  }, 3500);
}
