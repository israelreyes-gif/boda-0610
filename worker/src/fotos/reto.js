// Si la foto es de un reto, comprueba que se pueda apuntar a él.
import { HttpError } from "../http/errors.js";
import { leerMovil } from "../lib/movil.js";
import { estanAbiertos } from "../db/retos-abiertos.js";
import { existe } from "../db/retos.js";

export async function leerReto(envio, db, rol) {
  const valor = envio.get("reto");
  if (valor === null) return { retoId: null, movil: "" };
  const movil = leerMovil(envio.get("movil"));
  if (rol !== "novios" && !(await estanAbiertos(db))) {
    throw new HttpError("Los retos todavía no están abiertos", 403);
  }
  const retoId = /^\d{1,9}$/.test(valor) ? Number(valor) : 0;
  if (!(await existe(db, retoId))) throw new HttpError("Ese reto ya no está", 404);
  return { retoId, movil };
}
