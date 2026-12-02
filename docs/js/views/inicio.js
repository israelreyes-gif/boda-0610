// Portada: nombres, cuenta atrás, lugar, accesos y botón de confirmar.
import { elemento } from "../ui/dom.js";
import { verDetalles } from "../api/detalles.js";
import { fechaLarga } from "../lib/fechas.js";
import { portada } from "./inicio/portada.js";
import { cuentaAtras } from "./inicio/cuenta.js";
import { lugar } from "./inicio/lugar.js";
import { accesos } from "./inicio/accesos.js";

export async function vistaInicio() {
  const d = await verDetalles();
  return [
    portada(d, fechaLarga(d.fecha)),
    cuentaAtras(d.fecha, d.hora),
    lugar(d),
    accesos(d),
    elemento("a", { class: "boton empuja", href: "#/confirmar" }, "Confirmar asistencia"),
    elemento("a", { class: "pie-enlace", href: "#/privacidad" }, "Privacidad"),
  ].filter(Boolean);
}
