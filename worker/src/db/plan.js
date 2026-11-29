// Recuerda si el plan sugerido ya se ha cargado.
import { leerPrivado, borrarPrivado } from "./privado.js";

export async function planCargado(db) {
  return Boolean(await leerPrivado(db, "plan_cargado"));
}

// Devuelve false si ya lo estaba (por ejemplo, desde el otro móvil).
export async function reservarPlan(db) {
  const r = await db.prepare("INSERT OR IGNORE INTO privado (clave, valor) VALUES ('plan_cargado', '1')").run();
  return r.meta.changes > 0;
}

export const liberarPlan = (db) => borrarPrivado(db, "plan_cargado");
