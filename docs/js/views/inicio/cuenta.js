// Cuenta atrás.
import { elemento } from "../../ui/dom.js";
import { diasHasta } from "../../lib/fechas.js";

export function cuentaAtras(fecha) {
  const dias = diasHasta(fecha);
  if (dias < 0) return elemento("div", { class: "cuenta" }, "Gracias por acompañarnos");
  if (dias === 0) return elemento("div", { class: "cuenta" }, elemento("strong", {}, "¡Hoy!"), "Ha llegado el gran día");
  return elemento(
    "div",
    { class: "cuenta" },
    elemento("strong", {}, String(dias)),
    elemento("span", { class: "suave" }, dias === 1 ? "día para el sí, quiero" : "días para el sí, quiero"),
  );
}
