// Una mesa del plano (al tocarla se abre) y el hueco para crear otra.
import { elemento } from "../../../ui/dom.js";
import { dibujoMesa } from "./dibujo.js";

export function botonMesa({ id, nombre, plazas }, ocupadas) {
  return elemento(
    "a",
    {
      class: "redonda",
      href: `#/novios/invitados/mesa-${id}`,
      "aria-label": `${nombre}: ${ocupadas} de ${plazas} plazas ocupadas`,
    },
    dibujoMesa(ocupadas, plazas),
    elemento("span", { class: "fuerte" }, nombre),
  );
}

export function botonNueva() {
  return elemento(
    "a",
    { class: "redonda nueva", href: "#/novios/invitados/mesa-nueva" },
    elemento("span", { class: "mas", "aria-hidden": "true" }, "+"),
    elemento("span", { class: "fuerte" }, "Nueva mesa"),
  );
}
