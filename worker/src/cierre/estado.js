// Cuándo se cierra la app a los invitados y qué se ha hecho ya con los datos.
import { leerPrivado, escribirPrivado } from "../db/privado.js";
import { detallesActuales } from "../routes/detalles.js";
import { hoy } from "../cartas/fecha.js";
import { HttpError } from "../http/errors.js";
import { esFecha } from "../lib/texto.js";
import { sumarDias } from "./dias.js";

// Si los novios no eligen otra, se cierra a los 30 días de la boda.
const DIAS_POR_DEFECTO = 30;

export async function estadoCierre(db) {
  const boda = (await detallesActuales(db)).fecha;
  const elegida = await leerPrivado(db, "cierre_fecha");
  const fecha = elegida || sumarDias(boda, DIAS_POR_DEFECTO);
  return {
    fecha,
    minima: sumarDias(boda, 1),
    cerrada: hoy() >= fecha,
    pasada: hoy() > boda,
    copia: (await leerPrivado(db, "copia_hecha")) !== "", // ya se descargó la copia
    borrado: (await leerPrivado(db, "datos_borrados")) !== "",
    codigoCambiado: (await leerPrivado(db, "codigo_cambiado")) !== "", // desde que se borraron los datos
  };
}

export async function guardarCierre(db, fecha) {
  if (typeof fecha !== "string" || !esFecha(fecha)) throw new HttpError("La fecha no es válida");
  const { minima } = await estadoCierre(db);
  if (fecha < minima) throw new HttpError("No puede ser antes del día siguiente a la boda");
  await escribirPrivado(db, "cierre_fecha", fecha);
}
