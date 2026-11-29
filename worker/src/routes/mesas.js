// Mesas del banquete (zona de novios).
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import * as tabla from "../db/mesas.js";
import { confirmados } from "../db/asientos.js";
import { leerMesa } from "../mesas/leer.js";
import { nombreLibre } from "../mesas/nombre-libre.js";

export async function listar({ db }) {
  return json({ mesas: await tabla.todas(db), invitados: await confirmados(db) });
}

export async function crear({ request, db }) {
  const mesa = leerMesa(await leerJson(request));
  mesa.nombre ||= nombreLibre(await tabla.todas(db));
  return json({ id: await tabla.insertar(db, mesa) }, 201);
}

export async function editar({ request, db, id }) {
  const mesa = leerMesa(await leerJson(request));
  const actual = await tabla.una(db, id);
  if (!actual) throw new HttpError("Esa mesa ya no existe", 404);
  mesa.nombre ||= actual.nombre;
  if (!(await tabla.editar(db, id, mesa))) {
    throw new HttpError("Hay más personas sentadas que esas plazas. Quita alguna antes.", 409);
  }
  return json({ ok: true });
}

export async function borrar({ db, id }) {
  await tabla.eliminar(db, id);
  return json({ ok: true });
}
