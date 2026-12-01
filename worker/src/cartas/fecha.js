// Desde qué día pueden leer los novios: nunca antes del siguiente a la boda.
import { leerPrivado, escribirPrivado } from "../db/privado.js";
import { detallesActuales } from "../routes/detalles.js";
import { HttpError } from "../http/errors.js";
import { esFecha } from "../lib/texto.js";

export function diaSiguiente(iso) {
  const dia = new Date(`${iso}T00:00:00Z`);
  dia.setUTCDate(dia.getUTCDate() + 1);
  return dia.toISOString().slice(0, 10);
}

// El día de hoy en España, como AAAA-MM-DD.
export const hoy = (ahora = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(ahora);

export async function lectura(db) {
  const minima = diaSiguiente((await detallesActuales(db)).fecha);
  const elegida = await leerPrivado(db, "cartas_fecha");
  const fecha = elegida > minima ? elegida : minima;
  return { minima, fecha, legible: hoy() >= fecha };
}

export async function guardarFecha(db, fecha) {
  if (typeof fecha !== "string" || !esFecha(fecha)) throw new HttpError("La fecha no es válida");
  const { minima } = await lectura(db);
  if (fecha < minima) throw new HttpError("No puede ser antes del día siguiente a la boda");
  // Si es la primera posible, no se guarda: así sigue a la fecha de la boda.
  await escribirPrivado(db, "cartas_fecha", fecha === minima ? "" : fecha);
}
