// Quién ha confirmado y todavía no tiene sitio.
import { elemento } from "../../../ui/dom.js";

export function sinMesa(sueltos) {
  if (!sueltos.length) return [];
  return [
    elemento("h2", {}, `Sin mesa (${sueltos.length})`),
    elemento("ul", { class: "nombres" }, sueltos.map((i) => elemento("li", {}, i.nombre))),
  ];
}
