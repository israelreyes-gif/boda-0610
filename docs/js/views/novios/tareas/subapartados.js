// Selector: lista, presupuesto o proveedores.
import { elemento } from "../../../ui/dom.js";

const OPCIONES = [
  ["lista", "Lista", "#/novios/tareas"],
  ["presupuesto", "Presupuesto", "#/novios/tareas/presupuesto"],
  ["proveedores", "Proveedores", "#/novios/tareas/proveedores"],
];

export function subapartados(actual) {
  return elemento(
    "div",
    { class: "sub" },
    OPCIONES.map(([clave, texto, href]) => elemento("a", { href, "aria-current": clave === actual ? "page" : false }, texto)),
  );
}
