// Los novios entran siempre; los invitados, cuando está abierto.
import { HttpError } from "../http/errors.js";
import { estanAbiertas } from "../db/canciones-abiertas.js";

export async function exigirAbiertas(db, rol) {
  if (rol !== "novios" && !(await estanAbiertas(db))) {
    throw new HttpError("Las canciones todavía no están abiertas", 403);
  }
}
