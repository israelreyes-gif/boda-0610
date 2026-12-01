// La carta en blanco y el botón que cierra el sobre.
import { elemento } from "../../ui/dom.js";
import { formulario } from "../../ui/formulario.js";
import { fechaDia } from "../../lib/fechas.js";
import { papel } from "./papel.js";
import { cerrarSobre } from "./cerrar.js";
import { guardarBorrador } from "./borrador.js";

export function escribir({ abiertas, fecha, legible }, detalles, repintar) {
  const form = formulario("Cerrar el sobre", (datos) => cerrarSobre(datos, repintar), papel(detalles));
  form.addEventListener("input", () => guardarBorrador(Object.fromEntries(new FormData(form))));
  const cuando = legible ? "Podrán leerlo en cuanto lo envíes." : `Lo leerán a partir del ${fechaDia(fecha)}.`;
  return [
    elemento("h1", { class: "centro" }, "Un mensaje para los novios"),
    !abiertas && elemento("p", { class: "tarjeta centro" }, "Los invitados todavía no pueden escribir."),
    elemento("p", { class: "suave centro" }, cuando),
    form,
    elemento("a", { class: "boton secundario", href: "#/inicio" }, "Volver al inicio"),
  ].filter(Boolean);
}
