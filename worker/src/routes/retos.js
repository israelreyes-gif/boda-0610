// Retos de fotos.
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import * as tabla from "../db/retos.js";
import { estanAbiertos, abrirRetos } from "../db/retos-abiertos.js";
import { estaConectado } from "../storage/index.js";
import { leerMovil } from "../lib/movil.js";
import { leerTexto } from "../retos/leer.js";
import { IDEAS } from "../retos/ideas.js";

const TOPE = 30;

export async function ver({ db, rol, partes }) {
  const movil = leerMovil(partes[1]);
  const abiertos = await estanAbiertos(db);
  const novios = rol === "novios";
  const retos = abiertos || novios ? await tabla.todos(db, movil) : [];
  // Cuántas fotos tiene cada uno solo lo ven los novios.
  return json({
    abiertos,
    album: await estaConectado(db),
    retos: novios ? retos : retos.map(({ fotos, ...resto }) => resto),
  });
}

export async function crear({ request, db }) {
  const texto = leerTexto(await leerJson(request));
  if (!(await tabla.insertar(db, texto, TOPE))) throw new HttpError(`No puede haber más de ${TOPE} retos`);
  return json({ ok: true }, 201);
}

export async function ideas({ db }) {
  await tabla.insertarSiVacio(db, IDEAS);
  return json({ ok: true }, 201);
}

export async function editar({ request, db, id }) {
  const texto = leerTexto(await leerJson(request));
  if (!(await tabla.cambiar(db, id, texto))) throw new HttpError("Ese reto ya no está", 404);
  return json({ ok: true });
}

export async function borrar({ db, id }) {
  await tabla.eliminar(db, id);
  return json({ ok: true });
}

export async function abrir({ request, db }) {
  const { abiertos } = await leerJson(request);
  if (typeof abiertos !== "boolean") throw new HttpError("Datos no válidos");
  await abrirRetos(db, abiertos);
  return json({ ok: true });
}
