// Los campos de una tarea, vacíos o con lo que ya tiene.
import { elemento } from "../../ui/dom.js";
import { campo } from "../../ui/campo.js";
import { paraEscribir } from "../../lib/dinero.js";

export function camposTarea(t = {}) {
  const notas = campo("Notas", { name: "notas", maxlength: 2000, rows: 3 }, "textarea");
  notas.querySelector("textarea").value = t.notas || "";
  const dinero = (etiqueta, name) =>
    campo(etiqueta, { name, value: paraEscribir(t[name]), inputmode: "decimal", maxlength: 14 });
  return [
    campo("Tarea", { name: "titulo", value: t.titulo || "", required: true, maxlength: 120 }),
    campo("Fecha límite (opcional)", { name: "fecha", type: "date", value: t.fecha || "" }),
    notas,
    campo("Enlace a una web (opcional)", {
      name: "enlace", value: t.enlace || "", maxlength: 500, inputmode: "url",
      autocapitalize: "none", spellcheck: "false", placeholder: "https://",
    }),
    elemento("h2", {}, "Proveedor"),
    campo("Nombre", { name: "proveedor", value: t.proveedor || "", maxlength: 80 }),
    campo("Teléfono", { name: "telefono", type: "tel", value: t.telefono || "", maxlength: 30 }),
    elemento("h2", {}, "Dinero"),
    elemento("div", { class: "dos" }, dinero("Coste total (€)", "coste"), dinero("Ya pagado (€)", "pagado")),
    campo("Fecha del próximo pago", { name: "fecha_pago", type: "date", value: t.fecha_pago || "" }),
  ];
}
