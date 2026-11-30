// ¿Pueden hacer ya los invitados los retos? Los novios lo deciden.
import { leerPrivado, escribirPrivado } from "./privado.js";

export const estanAbiertos = async (db) => (await leerPrivado(db, "retos_abiertos")) === "1";

export const abrirRetos = (db, abiertos) => escribirPrivado(db, "retos_abiertos", abiertos ? "1" : "0");

// Para enseñar el botón en el inicio: abiertos y con alguno dentro.
export async function hayRetos(db) {
  return (await estanAbiertos(db)) && Boolean(await db.prepare("SELECT 1 FROM retos LIMIT 1").first());
}
