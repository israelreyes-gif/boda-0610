// Cuánto quieren gastar (en céntimos). Va en "privado": los invitados no lo ven.
import { leerPrivado, escribirPrivado } from "./privado.js";

export async function leerPresupuesto(db) {
  return Number(await leerPrivado(db, "presupuesto")) || 0;
}

export const escribirPresupuesto = (db, centimos) => escribirPrivado(db, "presupuesto", String(centimos));
