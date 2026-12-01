// El mensaje ya enviado: el sobre cerrado y cuándo se abrirá.
import { elemento } from "../../ui/dom.js";
import { fechaDia } from "../../lib/fechas.js";
import { sobre } from "./sobre.js";

export function guardada({ fecha, legible }, detalles) {
  const cuando = legible
    ? "Los novios ya pueden leer tu mensaje."
    : `Tu mensaje queda cerrado hasta el ${fechaDia(fecha)}.`;
  return [
    elemento("h1", { class: "centro" }, "¡Guardado!"),
    sobre(detalles),
    elemento("p", { class: "centro" }, cuando),
    elemento("a", { class: "boton secundario empuja", href: "#/inicio" }, "Volver al inicio"),
  ];
}
