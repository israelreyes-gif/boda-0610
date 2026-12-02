// Botones del inicio hacia lo que los novios hayan abierto.
// Pasada la boda solo queda el mensaje sorpresa. Según cuántos sean: en una fila, tres más juntos o cuatro de dos en dos.
import { elemento } from "../../ui/dom.js";
import { dibujo } from "../../ui/dibujos.js";

// [dato de los detalles, texto, dibujo, dirección, ¿solo hasta la boda?]
const ACCESOS = [
  ["horario", "Horario del día", "anillos", "#/horario", true],
  ["canciones", "Pide tu canción", "musica", "#/canciones", true],
  ["retos", "Retos de fotos", "camara", "#/retos", true],
  ["cartas", "Mensaje a los novios", "sobre", "#/carta", false],
];

export function accesos(detalles, pasada = false) {
  const abiertos = ACCESOS.filter(([clave, , , , soloAntes]) => detalles[clave] && !(pasada && soloAntes));
  if (!abiertos.length) return null;
  return elemento(
    "div",
    { class: ["accesos", abiertos.length === 3 && "juntos", abiertos.length > 3 && "pares"].filter(Boolean).join(" ") },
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
