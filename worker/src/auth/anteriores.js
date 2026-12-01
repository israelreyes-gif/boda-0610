// Claves que ya no valen. Un móvil que aún las use no cuenta como intento fallido.
import { leerPrivado, escribirPrivado } from "../db/privado.js";
import { sellarRapido, coincide } from "./sello.js";

const RECORDADAS = 10;

async function lista(db, tipo) {
  return JSON.parse((await leerPrivado(db, `${tipo}_anteriores`)) || "[]");
}

export async function recordar(db, tipo, clave) {
  const nueva = [await sellarRapido(clave), ...(await lista(db, tipo))].slice(0, RECORDADAS);
  await escribirPrivado(db, `${tipo}_anteriores`, JSON.stringify(nueva));
}

export async function esAnterior(db, tipo, clave) {
  for (const sello of await lista(db, tipo)) {
    if (await coincide(clave, sello)) return true;
  }
  return false;
}
