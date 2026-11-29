// Una tarea de la lista. Al tocarla se abre su ficha.
import { elemento } from "../../ui/dom.js";
import { marcarTarea } from "../../api/tareas.js";
import { vencimiento } from "../../lib/vencimiento.js";
import { enlaceWeb } from "./enlace-web.js";
import { accion } from "./accion.js";

export function filaTarea(tarea, repintar) {
  const { id, titulo, hecha, notas, enlace } = tarea;
  const { estado, texto } = vencimiento(tarea);
  return elemento(
    "li",
    { class: ["tarjeta fila tarea", hecha && "hecha", estado].filter(Boolean).join(" ") },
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
        texto && elemento("p", { class: "suave cuando" }, texto),
        notas && elemento("p", { class: "suave nota" }, notas),
      ),
      enlace && enlaceWeb(enlace, "web"),
    ),
    elemento("span", { class: "entrar", "aria-hidden": "true" }, "›"),
  );
}
