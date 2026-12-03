// Pestañas de la zona de novios.
import { elemento } from "../../ui/dom.js";

export const PESTANAS = [
  ["invitados", "Invitados"],
  ["tareas", "Tareas"],
  ["fotos", "Fotos"],
  ["detalles", "Detalles"],
  ["gestion", "Gestión"],
];

export function pestanas(actual) {
  return elemento(
    "div",
    { class: "pestanas" },
    PESTANAS.map(([id, texto]) =>
      elemento("a", { class: "boton", href: `#/novios/${id}`, "aria-current": id === actual && "page" }, texto),
    ),
  );
}
