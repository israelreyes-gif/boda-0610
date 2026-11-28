// Tareas de la organización (zona de novios).
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import { limpiar, esFecha } from "../lib/texto.js";
import * as tabla from "../db/tareas.js";

export async function listar({ db }) {
  return json(await tabla.todas(db));
}

export async function crear({ request, db }) {
  const datos = await leerJson(request);
  const titulo = limpiar(datos.titulo, 120);
  const fecha = limpiar(datos.fecha, 10);
  if (!titulo) throw new HttpError("Escribe la tarea");
  if (fecha && !esFecha(fecha)) throw new HttpError("La fecha no es válida");
  await tabla.insertar(db, titulo, fecha);
  return json({ ok: true }, 201);
}

export async function cambiar({ request, db, id }) {
  const { hecha } = await leerJson(request);
  if (typeof hecha !== "boolean") throw new HttpError("Datos no válidos");
  if (!(await tabla.marcar(db, id, hecha))) throw new HttpError("No existe", 404);
  return json({ ok: true });
}

export async function borrar({ db, id }) {
  await tabla.eliminar(db, id);
  return json({ ok: true });
}
