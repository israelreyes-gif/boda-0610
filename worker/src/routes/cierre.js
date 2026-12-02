// Fecha de cierre de la app para los invitados (solo los novios).
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { estadoCierre, guardarCierre } from "../cierre/estado.js";

export async function ver({ db }) {
  return json(await estadoCierre(db));
}

export async function cambiar({ request, db }) {
  await guardarCierre(db, (await leerJson(request)).fecha);
  return json(await estadoCierre(db));
}
