// Dar y quitar el corazón a una canción.
import { json } from "../http/response.js";
import { HttpError } from "../http/errors.js";
import * as votos from "../db/votos.js";
import { leerMovil } from "../canciones/leer.js";
import { exigirAbiertas } from "../canciones/permiso.js";

async function cambiar({ db, rol, id, partes }, cambio) {
  await exigirAbiertas(db, rol);
  const movil = leerMovil(partes[2]);
  if (!(await votos.existe(db, id))) throw new HttpError("Esa canción ya no está", 404);
  await cambio(db, id, movil);
  return json({ ok: true });
}

export const votar = (peticion) => cambiar(peticion, votos.poner);
export const retirar = (peticion) => cambiar(peticion, votos.quitar);
