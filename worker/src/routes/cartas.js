// Mensajes sorpresa para los novios. Antes de la fecha, el texto no sale de aquí.
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import * as tabla from "../db/cartas.js";
import { admitenCartas, abrirCartas } from "../db/cartas-abiertas.js";
import { lectura, guardarFecha } from "../cartas/fecha.js";
import { leerCarta } from "../cartas/leer.js";
import { leerMovil } from "../lib/movil.js";

const TOPE = 300;

// Lo que ve quien escribe: nunca el texto, ni siquiera el suyo.
export async function mia({ db, partes }) {
  const movil = leerMovil(partes[1]);
  const { fecha, legible } = await lectura(db);
  return json({ abiertas: await admitenCartas(db), fecha, legible, enviada: await tabla.hayDe(db, movil) });
}

export async function escribir({ request, db, rol }) {
  const datos = await leerJson(request);
  const movil = leerMovil(datos.movil);
  const carta = leerCarta(datos);
  if (rol !== "novios" && !(await admitenCartas(db))) {
    throw new HttpError("Todavía no se pueden enviar mensajes", 403);
  }
  if (!(await tabla.insertar(db, { ...carta, movil }, TOPE))) {
    if (await tabla.hayDe(db, movil)) throw new HttpError("Ya has enviado tu mensaje desde este móvil", 409);
    throw new HttpError("Ya no caben más mensajes");
  }
  return json({ ok: true }, 201);
}

export async function ver({ db }) {
  const estado = await lectura(db);
  return json({
    abiertas: await admitenCartas(db),
    ...estado,
    total: await tabla.contar(db),
    cartas: estado.legible ? await tabla.todas(db) : [],
  });
}

export async function abrir({ request, db }) {
  const { abiertas } = await leerJson(request);
  if (typeof abiertas !== "boolean") throw new HttpError("Datos no válidos");
  await abrirCartas(db, abiertas);
  return json({ ok: true });
}

export async function cambiarFecha({ request, db }) {
  await guardarFecha(db, (await leerJson(request)).fecha);
  return json({ ok: true });
}

export async function borrar({ db, id }) {
  if (!(await lectura(db)).legible) throw new HttpError("Todavía no se pueden tocar los mensajes", 403);
  await tabla.eliminar(db, id);
  return json({ ok: true });
}
