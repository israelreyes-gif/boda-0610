// Portada: nombres, cuenta atrás, lugar, accesos y botón de confirmar (que desaparece pasada la boda).
import { elemento } from "../ui/dom.js";
import { verDetalles } from "../api/detalles.js";
import { fechaLarga, diasHasta } from "../lib/fechas.js";
import { portada } from "./inicio/portada.js";
import { cuentaAtras } from "./inicio/cuenta.js";
import { lugar } from "./inicio/lugar.js";
import { accesos } from "./inicio/accesos.js";

export async function vistaInicio() {
  const d = await verDetalles();
  const pasada = diasHasta(d.fecha) < 0; // ya no hay nada que confirmar, pedir ni apuntarse
  return [
    portada(d, fechaLarga(d.fecha)),
    cuentaAtras(d.fecha, d.hora),
    lugar(d),
    accesos(d, pasada),
    !pasada && elemento("a", { class: "boton empuja", href: "#/confirmar" }, "Confirmar asistencia"),
    elemento(
      "p",
      { class: pasada ? "pie-enlaces empuja" : "pie-enlaces" },
      elemento("a", { class: "pie-enlace", href: "#/ayuda" }, "Ayuda"),
      "·",
      elemento("a", { class: "pie-enlace", href: "#/privacidad" }, "Privacidad"),
    ),
  ].filter(Boolean);
}
