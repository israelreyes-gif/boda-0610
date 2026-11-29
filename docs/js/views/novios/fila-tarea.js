// Una tarea de la lista. Al tocarla se abre su ficha.
import { elemento } from "../../ui/dom.js";
import { marcarTarea } from "../../api/tareas.js";
import { fechaLarga } from "../../lib/fechas.js";
import { enlaceWeb } from "./enlace-web.js";
import { accion } from "./accion.js";

export function filaTarea({ id, titulo, fecha, hecha, notas, enlace }, repintar) {
  return elemento(
    "li",
    { class: hecha ? "tarjeta fila tarea hecha" : "tarjeta fila tarea" },
    elemento("input", {
      type: "checkbox",
      checked: hecha,
      "aria-label": `Hecha: ${titulo}`,
      onChange: (e) => accion(() => marcarTarea(id, e.target.checked), repintar),
    }),
    elemento(
      "div",
      { class: "crece" },
      elemento(
        "a",
        { class: "abrir-ficha", href: `#/novios/tareas/${id}` },
        elemento("p", { class: "fuerte" }, titulo),
        fecha && elemento("p", { class: "suave" }, fechaLarga(fecha)),
        notas && elemento("p", { class: "suave nota" }, notas),
      ),
      enlace && enlaceWeb(enlace, "web"),
    ),
    elemento("span", { class: "entrar", "aria-hidden": "true" }, "›"),
  );
}
