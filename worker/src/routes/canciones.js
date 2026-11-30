// Canciones que piden los invitados.
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import * as tabla from "../db/canciones.js";
import { poner } from "../db/votos.js";
import { estanAbiertas, abrirCanciones } from "../db/canciones-abiertas.js";
import { leerCancion } from "../canciones/leer.js";
import { leerMovil } from "../lib/movil.js";
import { exigirAbiertas } from "../canciones/permiso.js";

const TOPE_TOTAL = 500;
const TOPE_INVITADO = 15;

export async function ver({ db, rol, partes }) {
  const movil = leerMovil(partes[1]);
  const abiertas = await estanAbiertas(db);
  const novios = rol === "novios";
  const canciones = abiertas || novios ? await tabla.todas(db, movil) : [];
  // Quién pidió cada una solo lo ven los novios.
  return json({ abiertas, canciones: novios ? canciones : canciones.map(({ quien, ...resto }) => resto) });
}

export async function pedir({ request, db, rol }) {
  await exigirAbiertas(db, rol);
  const cancion = leerCancion(await leerJson(request));
  const tope = rol === "novios" ? TOPE_TOTAL : TOPE_INVITADO;
  const nueva = await tabla.insertar(db, cancion, tope, TOPE_TOTAL);
  const guardada = await tabla.igual(db, cancion);
  if (!guardada) throw new HttpError("Ya no se pueden pedir más canciones desde este móvil", 429);
  await poner(db, guardada.id, cancion.movil); // quien la pide le da su corazón
  await tabla.completarEnlace(db, guardada.id, cancion.enlace); // si ya tiene uno, se queda
  return json({ repetida: !nueva }, nueva ? 201 : 200);
}

export async function borrar({ db, id }) {
  await tabla.eliminar(db, id);
  return json({ ok: true });
}

export async function abrir({ request, db }) {
  const { abiertas } = await leerJson(request);
  if (typeof abiertas !== "boolean") throw new HttpError("Datos no válidos");
  await abrirCanciones(db, abiertas);
  return json({ ok: true });
}
