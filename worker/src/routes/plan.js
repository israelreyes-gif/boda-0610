// Añade las tareas del plan sugerido que falten (zona de novios).
import { json } from "../http/response.js";
import { claveNombre } from "../lib/texto.js";
import * as tabla from "../db/tareas.js";
import { PLAN } from "../tareas/plan.js";
import { fechaLimite } from "../tareas/fecha-limite.js";
import { detallesActuales } from "./detalles.js";

export async function cargarPlan({ db }) {
  const { fecha } = await detallesActuales(db);
  const ya = new Set((await tabla.todas(db)).map((t) => claveNombre(t.titulo)));
  const faltan = PLAN.filter(([, , titulo]) => !ya.has(claveNombre(titulo)));
  if (!faltan.length) return json({ añadidas: 0 });
  const hechas = await db.batch(
    faltan.map(([meses, dias, titulo]) => tabla.nuevaSiFalta(db, titulo, fechaLimite(fecha, meses, dias))),
  );
  return json({ añadidas: hechas.reduce((suma, r) => suma + r.meta.changes, 0) }, 201);
}
