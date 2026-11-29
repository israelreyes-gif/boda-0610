// Consultas de tareas.
export async function todas(db) {
  const { results } = await db
    .prepare(
      `SELECT id, titulo, fecha, hecha, notas, enlace FROM tareas
       ORDER BY hecha, CASE WHEN fecha = '' THEN 1 ELSE 0 END, fecha, id`,
    )
    .all();
  return results.map((t) => ({ ...t, hecha: Boolean(t.hecha) }));
}

export function nueva(db, titulo, fecha) {
  return db.prepare("INSERT INTO tareas (titulo, fecha) VALUES (?, ?)").bind(titulo, fecha);
}

export async function insertar(db, titulo, fecha) {
  await nueva(db, titulo, fecha).run();
}

export async function marcar(db, id, hecha) {
  const r = await db.prepare("UPDATE tareas SET hecha = ? WHERE id = ?").bind(hecha ? 1 : 0, id).run();
  return r.meta.changes > 0;
}

export async function editar(db, id, { titulo, fecha, notas, enlace }) {
  const r = await db
    .prepare("UPDATE tareas SET titulo = ?, fecha = ?, notas = ?, enlace = ? WHERE id = ?")
    .bind(titulo, fecha, notas, enlace, id)
    .run();
  return r.meta.changes > 0;
}

export async function eliminar(db, id) {
  await db.prepare("DELETE FROM tareas WHERE id = ?").bind(id).run();
}
