// Cabecera de la entrada: "Nuestra boda" hasta que haya nombres.
import { verPortada } from "../../api/portada.js";
import { fechaLarga } from "../../lib/fechas.js";
import { portada } from "../inicio/portada.js";

export function cabecera() {
  // El espacio reserva el hueco de la fecha para que nada salte al cargar.
  const provisional = portada({}, " ");
  verPortada()
    .then((d) => provisional.replaceWith(portada(d, fechaLarga(d.fecha))))
    .catch(() => {}); // Sin conexión se queda la provisional.
  return provisional;
}
