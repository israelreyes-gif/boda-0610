// Quién puede ver las fotos.
import { elemento } from "../../ui/dom.js";
import { guardarVisibilidad } from "../../api/album.js";
import { accion } from "./accion.js";

const OPCIONES = [["novios", "Solo los novios"], ["todos", "Todos los invitados"]];

export function visibilidad({ visibilidad: actual }, repintar) {
  const botones = OPCIONES.map(([valor, texto]) =>
    elemento(
      "button",
      {
        type: "button",
        "aria-pressed": String(valor === actual),
        onClick: () => valor !== actual && accion(() => guardarVisibilidad(valor), repintar),
      },
      texto,
    ),
  );
  return elemento(
    "div",
    { class: "tarjeta bloque" },
    elemento("p", { class: "fuerte" }, "Quién ve las fotos"),
    elemento("div", { class: "opciones" }, botones),
    elemento("p", { class: "suave" }, "Los invitados pueden subir fotos en los dos casos."),
  );
}
