// Carga el plan sugerido, una sola vez (zona de novios).
import { json } from "../http/response.js";
import { HttpError } from "../http/errors.js";
import { claveNombre } from "../lib/texto.js";
import * as tabla from "../db/tareas.js";
import { reservarPlan, liberarPlan } from "../db/plan.js";
import { PLAN } from "../tareas/plan.js";
import { fechaLimite } from "../tareas/fecha-limite.js";
import { detallesActuales } from "./detalles.js";

export async function cargarPlan({ db }) {
  if (!(await reservarPlan(db))) throw new HttpError("El plan ya está cargado", 409);
  try {
    const { fecha } = await detallesActuales(db);
    const ya = new Set((await tabla.todas(db)).map((t) => claveNombre(t.titulo)));
    const nuevas = PLAN.filter(([, , titulo]) => !ya.has(claveNombre(titulo)));
    if (nuevas.length) {
      await db.batch(nuevas.map(([meses, dias, titulo]) => tabla.nueva(db, titulo, fechaLimite(fecha, meses, dias))));
    }
    return json({ añadidas: nuevas.length }, 201);
  } catch (e) {
    await liberarPlan(db);
    throw e;
  }
}
