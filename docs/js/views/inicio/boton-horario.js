// Entrada al horario, cuando los novios lo han publicado.
import { elemento } from "../../ui/dom.js";
import { dibujo } from "../../ui/dibujos.js";

export function botonHorario() {
  return elemento(
    "a",
    { class: "tarjeta fila enlace ir-horario", href: "#/horario" },
    elemento("span", { class: "momento-dibujo" }, dibujo("anillos")),
    elemento(
      "div",
      { class: "crece" },
      elemento("p", { class: "fuerte" }, "Horario del día"),
      elemento("p", { class: "suave" }, "Qué pasa y a qué hora"),
    ),
    elemento("span", { class: "entrar", "aria-hidden": "true" }, "›"),
  );
}
