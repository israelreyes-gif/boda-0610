// Antes de la fecha: solo cuántos hay.
import { elemento } from "../../../ui/dom.js";
import { fechaDia } from "../../../lib/fechas.js";
import { sello } from "../../carta/sello.js";

export function cerradas({ total, fecha }, detalles) {
  return elemento(
    "div",
    { class: "tarjeta cerradas" },
    sello(detalles),
    elemento("p", { class: "cuantos" }, String(total)),
    elemento("p", { class: "fuerte" }, total === 1 ? "mensaje guardado" : "mensajes guardados"),
    elemento("p", { class: "suave" }, `Se abren el ${fechaDia(fecha)}. Hasta entonces nadie los ve en la app.`),
  );
}
