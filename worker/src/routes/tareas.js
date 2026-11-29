// Tareas de la organización (zona de novios).
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import * as tabla from "../db/tareas.js";
import { planCargado } from "../db/plan.js";
import { leerBase, leerTarea } from "../tareas/leer.js";

export async function listar({ db }) {
  return json({ tareas: await tabla.todas(db), planCargado: await planCargado(db) });
}

export async function crear({ request, db }) {
  const { titulo, fecha } = leerBase(await leerJson(request));
  await tabla.insertar(db, titulo, fecha);
  return json({ ok: true }, 201);
}

// Marcar o desmarcar como hecha.
export async function cambiar({ request, db, id }) {
  const { hecha } = await leerJson(request);
  if (typeof hecha !== "boolean") throw new HttpError("Datos no válidos");
  if (!(await tabla.marcar(db, id, hecha))) throw new HttpError("No existe", 404);
  return json({ ok: true });
}

export async function editar({ request, db, id }) {
  const tarea = leerTarea(await leerJson(request));
  if (!(await tabla.editar(db, id, tarea))) throw new HttpError("Esa tarea ya no existe", 404);
  return json({ ok: true });
}

export async function borrar({ db, id }) {
  await tabla.eliminar(db, id);
  return json({ ok: true });
}
