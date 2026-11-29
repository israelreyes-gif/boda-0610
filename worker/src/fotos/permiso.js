// Quién puede ver las fotos. Mientras no se cambie, solo los novios.
import { HttpError } from "../http/errors.js";
import { leerPrivado, escribirPrivado } from "../db/privado.js";

export const OPCIONES = ["novios", "todos"];

export async function visibilidad(db) {
  return (await leerPrivado(db, "fotos_visibles")) || "novios";
}

export const cambiarVisibilidad = (db, valor) => escribirPrivado(db, "fotos_visibles", valor);

export async function puedeVer(db, rol) {
  return rol === "novios" || (await visibilidad(db)) === "todos";
}

export async function exigirVer(db, rol) {
  if (!(await puedeVer(db, rol))) throw new HttpError("Las fotos solo las ven los novios", 403);
}
