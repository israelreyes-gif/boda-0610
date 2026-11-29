// Horario del día de la boda. Los invitados solo lo reciben si está publicado.
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import * as tabla from "../db/horario.js";
import { esVisible, cambiarVisible } from "../db/horario-visible.js";
import { leerMomento } from "../horario/leer.js";
import { ordenar } from "../horario/orden.js";
import { horarioEjemplo } from "../horario/ejemplo.js";
import { detallesActuales } from "./detalles.js";

export async function ver({ db, rol }) {
  const visible = await esVisible(db);
  const momentos = visible || rol === "novios" ? ordenar(await tabla.todos(db)) : [];
  return json({ visible, momentos });
}

export async function crear({ request, db }) {
  await tabla.insertar(db, leerMomento(await leerJson(request)));
  return json({ ok: true }, 201);
}

export async function editar({ request, db, id }) {
  const momento = leerMomento(await leerJson(request));
  if (!(await tabla.editar(db, id, momento))) throw new HttpError("Ese momento ya no existe", 404);
  return json({ ok: true });
}

export async function borrar({ db, id }) {
  await tabla.eliminar(db, id);
  return json({ ok: true });
}

export async function publicar({ request, db }) {
  const { visible } = await leerJson(request);
  if (typeof visible !== "boolean") throw new HttpError("Datos no válidos");
  await cambiarVisible(db, visible);
  return json({ ok: true });
}

export async function ejemplo({ db }) {
  const { hora } = await detallesActuales(db);
  return json({ añadidos: await tabla.insertarSiVacio(db, horarioEjemplo(hora)) });
}
