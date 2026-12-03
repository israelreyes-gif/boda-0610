// Portada: nombres, cuenta atrás, lugar, botón de confirmar (que desaparece pasada la boda) y accesos.
import { verDetalles } from "../api/detalles.js";
import { fechaLarga, diasHasta } from "../lib/fechas.js";
import { portada } from "./inicio/portada.js";
import { cuentaAtras } from "./inicio/cuenta.js";
import { lugar } from "./inicio/lugar.js";
import { accesos } from "./inicio/accesos.js";
import { confirmarAsistencia } from "./inicio/confirmar.js";

export async function vistaInicio() {
  const d = await verDetalles();
  const pasada = diasHasta(d.fecha) < 0; // ya no hay nada que confirmar, pedir ni apuntarse
  return [
    portada(d, fechaLarga(d.fecha)),
    cuentaAtras(d.fecha, d.hora),
    lugar(d),
    !pasada && confirmarAsistencia(),
    accesos(d, pasada),
  ].filter(Boolean);
}
