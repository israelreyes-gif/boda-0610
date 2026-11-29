// ¿Pueden ver ya los invitados el horario? Los novios lo deciden.
import { leerPrivado, escribirPrivado } from "./privado.js";

export const esVisible = async (db) => (await leerPrivado(db, "horario_visible")) === "1";

export const cambiarVisible = (db, visible) => escribirPrivado(db, "horario_visible", visible ? "1" : "0");

// Para enseñar el botón en el inicio: visible y con algo dentro.
export async function hayHorario(db) {
  return (await esVisible(db)) && Boolean(await db.prepare("SELECT 1 FROM horario LIMIT 1").first());
}
