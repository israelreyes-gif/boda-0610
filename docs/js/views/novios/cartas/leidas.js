// Desde la fecha: todas las cartas.
import { elemento } from "../../../ui/dom.js";
import { botonBorrarCarta } from "./borrar.js";

export function leidas(cartas, repintar) {
  if (!cartas.length) return [elemento("p", { class: "suave centro" }, "No hay mensajes.")];
  const cuantas = cartas.length === 1 ? "1 mensaje para vosotros" : `${cartas.length} mensajes para vosotros`;
  const una = (carta) =>
    elemento(
      "li",
      { class: "carta leida" },
      elemento("p", { class: "texto" }, carta.texto),
      elemento("p", { class: "de" }, carta.firma),
      botonBorrarCarta(carta, repintar),
    );
  return [elemento("p", { class: "suave centro" }, cuantas), elemento("ul", { class: "cartas" }, cartas.map(una))];
}
