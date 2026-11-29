// Los proveedores anotados en las tareas, por orden alfabético.
import { elemento } from "../../../ui/dom.js";
import { enlaceWeb } from "../enlace-web.js";
import { enlaceLlamar } from "../enlace-llamar.js";

function tarjeta({ id, titulo, proveedor, telefono, enlace }) {
  return elemento(
    "li",
    { class: "tarjeta proveedor" },
    elemento("p", { class: "fuerte" }, proveedor),
    elemento("p", { class: "suave" }, titulo),
    elemento(
      "div",
      { class: "acciones" },
      telefono && enlaceLlamar(telefono, "boton secundario"),
      enlace && enlaceWeb(enlace, "boton secundario", "Web ↗"),
      elemento("a", { class: "boton secundario", href: `#/novios/tareas/${id}` }, "Ver tarea"),
    ),
  );
}

export function proveedores({ tareas }) {
  const lista = tareas.filter((t) => t.proveedor).sort((a, b) => a.proveedor.localeCompare(b.proveedor, "es"));
  if (!lista.length) {
    return [elemento("p", { class: "suave centro" }, "Todavía no hay proveedores. Anotad su nombre en la ficha de una tarea.")];
  }
  return [elemento("ul", { class: "lista" }, lista.map(tarjeta))];
}
