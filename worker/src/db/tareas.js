// Consultas de tareas.
export async function todas(db) {
  const { results } = await db
    .prepare(
      `SELECT id, titulo, fecha, hecha FROM tareas
       ORDER BY hecha, CASE WHEN fecha = '' THEN 1 ELSE 0 END, fecha, id`,
    )
    .all();
  return results.map((t) => ({ ...t, hecha: Boolean(t.hecha) }));
}

export async function insertar(db, titulo, fecha) {
  await db.prepare("INSERT INTO tareas (titulo, fecha) VALUES (?, ?)").bind(titulo, fecha).run();
}

export async function marcar(db, id, hecha) {
  const r = await db.prepare("UPDATE tareas SET hecha = ? WHERE id = ?").bind(hecha ? 1 : 0, id).run();
  return r.meta.changes > 0;
}

export async function eliminar(db, id) {
  await db.prepare("DELETE FROM tareas WHERE id = ?").bind(id).run();
}
