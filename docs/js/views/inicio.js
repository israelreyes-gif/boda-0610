// Portada: nombres, cuenta atrás, lugar, horario y botón de confirmar.
import { elemento } from "../ui/dom.js";
import { verDetalles } from "../api/detalles.js";
import { fechaLarga } from "../lib/fechas.js";
import { portada } from "./inicio/portada.js";
import { cuentaAtras } from "./inicio/cuenta.js";
import { lugar } from "./inicio/lugar.js";
import { botonHorario } from "./inicio/boton-horario.js";

export async function vistaInicio() {
  const d = await verDetalles();
  return [
    portada(d, fechaLarga(d.fecha)),
    cuentaAtras(d.fecha, d.hora),
    lugar(d),
    d.horario && botonHorario(),
    elemento("a", { class: "boton empuja", href: "#/confirmar" }, "Confirmar asistencia"),
  ].filter(Boolean);
}
