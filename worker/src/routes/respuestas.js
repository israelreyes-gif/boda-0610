// Respuestas de invitados: unir, separar o descartar (zona de novios).
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import * as invitados from "../db/invitados.js";
import * as tabla from "../db/respuestas.js";
import { unir } from "../invitados/unir.js";
import { separar } from "../invitados/separar.js";

async function buscar(db, id) {
  const respuesta = await tabla.una(db, id);
  if (!respuesta) throw new HttpError("Esa respuesta ya no existe", 404);
  return respuesta;
}

// Crea una ficha con el nombre de la respuesta.
async function fichaNueva(db, { nombre, clave }) {
  if (!(await invitados.insertar(db, nombre, clave))) {
    throw new HttpError("Ya hay un invitado con ese nombre. Elígelo en la lista.", 409);
  }
  return invitados.porClave(db, clave);
}

export async function unirRespuesta({ request, db, id }) {
  const { invitadoId, nuevo } = await leerJson(request);
  const respuesta = await buscar(db, id);
  if (respuesta.invitadoId) throw new HttpError("Esa respuesta ya está unida", 409);
  const ficha = nuevo === true ? await fichaNueva(db, respuesta) : await invitados.uno(db, Number(invitadoId) || 0);
  if (!ficha) throw new HttpError("Ese invitado ya no está en la lista", 404);
  // Una persona, una respuesta: para cambiarla, primero se separa la que tiene.
  if (await tabla.ultimaDe(db, ficha.id)) throw new HttpError("Esa persona ya tiene una respuesta unida. Sepárala antes en su ficha.", 409);
  await unir(db, respuesta, ficha.id);
  return json({ ok: true });
}

export async function separarRespuesta({ db, id }) {
  const respuesta = await buscar(db, id);
  if (respuesta.invitadoId) await separar(db, respuesta);
  return json({ ok: true });
}

export async function descartarRespuesta({ db, id }) {
  const respuesta = await buscar(db, id);
  if (respuesta.invitadoId) throw new HttpError("Sepárala antes de descartarla", 409);
  await tabla.eliminar(db, id);
  return json({ ok: true });
}
