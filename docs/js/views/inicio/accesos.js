// Botones del inicio hacia lo que los novios hayan abierto.
import { elemento } from "../../ui/dom.js";
import { dibujo } from "../../ui/dibujos.js";

// [dato de los detalles, texto, dibujo, dirección]
const ACCESOS = [
  ["horario", "Horario del día", "anillos", "#/horario"],
  ["canciones", "Pide tu canción", "musica", "#/canciones"],
  ["retos", "Retos de fotos", "camara", "#/retos"],
];

export function accesos(detalles) {
  const abiertos = ACCESOS.filter(([clave]) => detalles[clave]);
  if (!abiertos.length) return null;
  return elemento(
    "div",
    { class: abiertos.length > 2 ? "accesos juntos" : "accesos" },
    abiertos.map(([clave, texto, icono, href]) =>
      elemento(
        "a",
        { class: `tarjeta acceso ir-${clave}`, href },
        elemento("span", { class: "momento-dibujo" }, dibujo(icono)),
        elemento("span", { class: "fuerte" }, texto),
      ),
    ),
  );
}
