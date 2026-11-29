// Lo que queda disponible y las sumas de todas las tareas.
import { elemento } from "../../../ui/dom.js";
import { euros, comprometido } from "../../../lib/dinero.js";

const linea = (etiqueta, centimos) =>
  elemento("div", { class: "linea" }, elemento("span", {}, etiqueta), elemento("strong", {}, euros(centimos)));

export function resumenDinero(tareas, objetivo) {
  const total = tareas.reduce((suma, t) => suma + comprometido(t), 0);
  const pagado = tareas.reduce((suma, t) => suma + t.pagado, 0);
  const pasado = objetivo > 0 && total > objetivo;
  const [titulo, cifra] = !objetivo
    ? ["Comprometido", total]
    : pasado ? ["Os pasáis en", total - objetivo] : ["Disponible", objetivo - total];
  const relleno = elemento("div");
  relleno.style.width = `${objetivo ? Math.min(100, (total / objetivo) * 100) : 0}%`;
  return elemento(
    "div",
    { class: pasado ? "tarjeta dinero pasado" : "tarjeta dinero" },
    elemento("div", { class: "cifra" }, elemento("span", { class: "fuerte" }, titulo), elemento("strong", {}, euros(cifra))),
    objetivo > 0 && elemento("div", { class: "barra" }, relleno),
    objetivo > 0 && linea("Queremos gastar", objetivo),
    objetivo > 0 && linea("Comprometido", total),
    linea("Pagado", pagado),
    linea("Falta por pagar", total - pagado),
  );
}
