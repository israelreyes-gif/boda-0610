// Sentar y levantar invitados (zona de novios). "id" es la mesa y "otro" el invitado.
import { json } from "../http/response.js";
import { HttpError } from "../http/errors.js";
import { ocupar, dejar, haConfirmado } from "../db/asientos.js";
import { una } from "../db/mesas.js";
import * as invitados from "../db/invitados.js";

async function motivo(db, mesa, invitado) {
  if (!(await una(db, mesa))) return new HttpError("Esa mesa ya no existe", 404);
  if (!(await invitados.uno(db, invitado))) return new HttpError("Ese invitado ya no está en la lista", 404);
  if (!(await haConfirmado(db, invitado))) return new HttpError("Solo se puede sentar a quien ha confirmado", 409);
  return new HttpError("La mesa está completa", 409);
}

export async function sentar({ db, id, otro }) {
  if (!(await ocupar(db, id, otro))) throw await motivo(db, id, otro);
  return json({ ok: true });
}

export async function levantar({ db, id, otro }) {
  await dejar(db, id, otro);
  return json({ ok: true });
}
