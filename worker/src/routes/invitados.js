// Lista de invitados (zona de novios).
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import { limpiar, claveNombre } from "../lib/texto.js";
import * as tabla from "../db/invitados.js";
import * as respuestas from "../db/respuestas.js";
import { unirSiCoincide } from "../invitados/unir.js";

const ESTADOS = ["pendiente", "si", "no"];
const REPETIDO = "Ya está en la lista";

function leerNombre(valor) {
  const nombre = limpiar(valor, 80);
  if (nombre.length < 2) throw new HttpError("Escribe un nombre");
  return { nombre, clave: claveNombre(nombre) };
}

// La lista, con las respuestas unidas a cada ficha, y aparte las que faltan por unir.
export async function listar({ db }) {
  const todas = await respuestas.todas(db);
  const invitados = (await tabla.todos(db)).map((i) => ({
    ...i,
    respuestas: todas.filter((r) => r.invitadoId === i.id).map(({ id, nombre }) => ({ id, nombre })),
  }));
  const porUnir = todas
    .filter((r) => !r.invitadoId)
    .map(({ id, nombre, estado, menu, mensaje }) => ({ id, nombre, estado, menu, mensaje }));
  return json({ invitados, porUnir });
}

export async function crear({ request, db }) {
  const { nombre, clave } = leerNombre((await leerJson(request)).nombre);
  if (!(await tabla.insertar(db, nombre, clave))) throw new HttpError(REPETIDO, 409);
  await unirSiCoincide(db, clave);
  return json({ ok: true }, 201);
}

export async function cambiar({ request, db, id }) {
  const datos = await leerJson(request);
  const { nombre, clave } = leerNombre(datos.nombre);
  if (!ESTADOS.includes(datos.estado)) throw new HttpError("Estado no válido");
  if (!(await tabla.uno(db, id))) throw new HttpError("No existe", 404);
  const otro = await tabla.porClave(db, clave);
  if (otro && otro.id !== id) throw new HttpError(REPETIDO, 409);
  const ficha = { nombre, clave, estado: datos.estado, menu: limpiar(datos.menu, 200), mensaje: limpiar(datos.mensaje, 500) };
  await tabla.editar(db, id, ficha);
  await unirSiCoincide(db, clave);
  return json({ ok: true });
}

export async function borrar({ db, id }) {
  await respuestas.eliminarDe(db, id);
  await tabla.eliminar(db, id);
  return json({ ok: true });
}
