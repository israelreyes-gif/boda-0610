// Una persona con su botón para sentarla o quitarla.
import { elemento } from "../../../ui/dom.js";

export function filaAsiento({ nombre, menu }, { texto, clase, aviso, alTocar }) {
  const detalle = [aviso, menu && `Menú: ${menu}`].filter(Boolean).join(" · ");
  const tocar = (e) => {
    e.currentTarget.disabled = true; // un solo toque
    alTocar();
  };
  return elemento(
    "li",
    { class: "tarjeta fila" },
    elemento("div", { class: "crece" }, elemento("p", { class: "fuerte" }, nombre), detalle && elemento("p", { class: "suave" }, detalle)),
    elemento("button", { type: "button", class: clase, "aria-label": `${texto}: ${nombre}`, onClick: tocar }, texto),
  );
}
