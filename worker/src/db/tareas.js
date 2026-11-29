// Consultas de tareas. El dinero se guarda en céntimos.
const EDITABLES = ["titulo", "fecha", "notas", "enlace", "proveedor", "telefono", "coste", "pagado", "fecha_pago"];

export async function todas(db) {
  const { results } = await db
    .prepare(
      `SELECT id, hecha, ${EDITABLES.join(", ")} FROM tareas
       ORDER BY hecha, CASE WHEN fecha = '' THEN 1 ELSE 0 END, fecha, id`,
    )
    .all();
  return results.map((t) => ({ ...t, hecha: Boolean(t.hecha) }));
}

const valores = (tarea) => EDITABLES.map((c) => tarea[c]);

export async function insertar(db, tarea) {
  await db
    .prepare(`INSERT INTO tareas (${EDITABLES.join(", ")}) VALUES (${EDITABLES.map(() => "?").join(", ")})`)
    .bind(...valores(tarea))
    .run();
}

// Para cargar el plan: no inserta si ya hay una con ese título.
export function nuevaSiFalta(db, titulo, fecha) {
  return db
    .prepare("INSERT INTO tareas (titulo, fecha) SELECT ?1, ?2 WHERE NOT EXISTS (SELECT 1 FROM tareas WHERE titulo = ?1)")
    .bind(titulo, fecha);
}

export async function marcar(db, id, hecha) {
  const r = await db.prepare("UPDATE tareas SET hecha = ? WHERE id = ?").bind(hecha ? 1 : 0, id).run();
  return r.meta.changes > 0;
}

export async function editar(db, id, tarea) {
  const r = await db
    .prepare(`UPDATE tareas SET ${EDITABLES.map((c) => `${c} = ?`).join(", ")} WHERE id = ?`)
    .bind(...valores(tarea), id)
    .run();
  return r.meta.changes > 0;
}

export async function eliminar(db, id) {
  await db.prepare("DELETE FROM tareas WHERE id = ?").bind(id).run();
}
