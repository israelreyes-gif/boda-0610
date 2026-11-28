// Lista de invitados (zona de novios).
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import { limpiar, claveNombre } from "../lib/texto.js";
import * as tabla from "../db/invitados.js";

const ESTADOS = ["pendiente", "si", "no"];

export async function listar({ db }) {
  return json(await tabla.todos(db));
}

export async function crear({ request, db }) {
  const nombre = limpiar((await leerJson(request)).nombre, 80);
  if (nombre.length < 2) throw new HttpError("Escribe un nombre");
  const nuevo = await tabla.insertar(db, nombre, claveNombre(nombre));
  if (!nuevo) throw new HttpError("Ya está en la lista", 409);
  return json({ ok: true }, 201);
}

export async function cambiar({ request, db, id }) {
  const { estado } = await leerJson(request);
  if (!ESTADOS.includes(estado)) throw new HttpError("Estado no válido");
  if (!(await tabla.ponerEstado(db, id, estado))) throw new HttpError("No existe", 404);
  return json({ ok: true });
}

export async function borrar({ db, id }) {
  await tabla.eliminar(db, id);
  return json({ ok: true });
}
