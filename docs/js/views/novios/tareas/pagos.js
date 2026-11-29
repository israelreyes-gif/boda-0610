// Lo que falta por pagar, ordenado por fecha (sin fecha, al final).
import { elemento } from "../../../ui/dom.js";
import { euros, pendiente } from "../../../lib/dinero.js";
import { fechaCorta } from "../../../lib/fechas.js";

function filaPago(t) {
  const detalle = [t.proveedor, t.fecha_pago ? fechaCorta(t.fecha_pago) : "sin fecha"].filter(Boolean).join(" · ");
  return elemento(
    "li",
    {},
    elemento(
      "a",
      { class: "tarjeta fila enlace", href: `#/novios/tareas/${t.id}` },
      elemento("div", { class: "crece" }, elemento("p", { class: "fuerte" }, t.titulo), elemento("p", { class: "suave" }, detalle)),
      elemento("strong", {}, euros(pendiente(t))),
      elemento("span", { class: "entrar", "aria-hidden": "true" }, "›"),
    ),
  );
}

export function proximosPagos(tareas) {
  const orden = (t) => t.fecha_pago || "9999";
  const pagos = tareas.filter((t) => pendiente(t) > 0).sort((a, b) => orden(a).localeCompare(orden(b)));
  return [
    elemento("h2", {}, "Próximos pagos"),
    pagos.length
      ? elemento("ul", { class: "lista" }, pagos.map(filaPago))
      : elemento("p", { class: "suave centro" }, "No hay nada pendiente. Anotad el coste en cada tarea."),
  ];
}
