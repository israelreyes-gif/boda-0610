// Testigo para el móvil de los novios que lo pide.
import { json } from "../http/response.js";
import { crearTestigo } from "../auth/dispositivo.js";

export async function nuevoTestigo({ env, db }) {
  return json({ testigo: await crearTestigo(db, env) }, 201);
}
