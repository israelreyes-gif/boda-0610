// Una persona de la lista. Al tocarla se abre su ficha.
import { elemento } from "../../ui/dom.js";
import { ESTADOS } from "../../lib/estados.js";

export function filaInvitado({ id, nombre, estado, menu, respuestas }) {
  const determinado = estado !== "pendiente" && !respuestas.length;
  const detalle = [determinado && "Anotado de palabra", menu && `Menú: ${menu}`].filter(Boolean).join(" · ");
  return elemento(
    "li",
    {},
    elemento(
      "a",
      { class: "tarjeta fila enlace", href: `#/novios/invitados/${id}` },
      elemento("div", { class: "crece" }, elemento("p", { class: "fuerte" }, nombre), detalle && elemento("p", { class: "suave" }, detalle)),
      elemento("span", { class: `etiqueta ${estado}` }, ESTADOS[estado]),
      elemento("span", { class: "entrar", "aria-hidden": "true" }, "›"),
    ),
  );
}
