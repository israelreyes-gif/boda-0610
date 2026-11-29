// Qué está pasando ahora, según la hora del móvil.
import { diasHasta } from "./fechas.js";

const AMANECE = 6 * 60; // antes de las 6:00 sigue siendo la noche de la boda
const enMinutos = (h, m) => h * 60 + m;
const posicion = (minutos) => (minutos < AMANECE ? minutos + 24 * 60 : minutos);

// Devuelve el último momento que ya ha empezado, o undefined si hoy no es la boda.
export function momentoActual(momentos, fecha, ahora = new Date()) {
  const minutos = enMinutos(ahora.getHours(), ahora.getMinutes());
  const dia = minutos < AMANECE ? -1 : 0; // de madrugada, la boda fue "ayer"
  if (diasHasta(fecha, ahora) !== dia) return undefined;
  return momentos.findLast((m) => posicion(enMinutos(...m.hora.split(":").map(Number))) <= posicion(minutos));
}
