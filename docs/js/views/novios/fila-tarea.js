// Una tarea.
import { elemento } from "../../ui/dom.js";
import { marcarTarea, borrarTarea } from "../../api/tareas.js";
import { fechaLarga } from "../../lib/fechas.js";
import { accion } from "./accion.js";

export function filaTarea({ id, titulo, fecha, hecha }, repintar) {
  const quitar = () => {
    if (confirm(`¿Borrar la tarea «${titulo}»?`)) accion(() => borrarTarea(id), repintar);
  };
  return elemento(
    "li",
    { class: hecha ? "tarjeta fila hecha" : "tarjeta fila" },
    elemento("input", {
      type: "checkbox",
      checked: hecha,
      "aria-label": `Hecha: ${titulo}`,
      onChange: (e) => accion(() => marcarTarea(id, e.target.checked), repintar),
    }),
    elemento(
      "div",
      { class: "crece" },
      elemento("p", { class: "fuerte" }, titulo),
      fecha && elemento("p", { class: "suave" }, fechaLarga(fecha)),
    ),
    elemento("button", { class: "quitar", type: "button", "aria-label": `Borrar ${titulo}`, onClick: quitar }, "×"),
  );
}
