// Cuántos han confirmado.
import { elemento } from "../../ui/dom.js";

export function resumen(lista) {
  const cuenta = (estado) => lista.filter((i) => i.estado === estado).length;
  const si = cuenta("si");
  const porcentaje = lista.length ? Math.round((si / lista.length) * 100) : 0;
  const relleno = elemento("div");
  relleno.style.width = `${porcentaje}%`;
  return elemento(
    "div",
    { class: "tarjeta" },
    elemento("div", { class: "cifra" }, elemento("span", { class: "fuerte" }, "Confirmados"), elemento("strong", {}, `${si} / ${lista.length}`)),
    elemento("div", { class: "barra" }, relleno),
    elemento("p", { class: "suave" }, `Pendientes: ${cuenta("pendiente")} · No vienen: ${cuenta("no")}`),
  );
}
