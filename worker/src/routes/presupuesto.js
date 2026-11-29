// Guarda cuánto quieren gastar (zona de novios).
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { leerDinero } from "../tareas/dinero.js";
import { escribirPresupuesto } from "../db/presupuesto.js";

export async function guardarPresupuesto({ request, db }) {
  await escribirPresupuesto(db, leerDinero((await leerJson(request)).objetivo));
  return json({ ok: true });
}
