// Consultas de las mesas.
export async function todas(db) {
  const { results } = await db.prepare("SELECT id, nombre, plazas FROM mesas ORDER BY id").all();
  return results;
}

export function una(db, id) {
  return db.prepare("SELECT id, nombre, plazas FROM mesas WHERE id = ?").bind(id).first();
}

// Devuelve el número de la mesa nueva.
export async function insertar(db, { nombre, plazas }) {
  const r = await db.prepare("INSERT INTO mesas (nombre, plazas) VALUES (?, ?)").bind(nombre, plazas).run();
  return r.meta.last_row_id;
}

// No deja menos plazas que personas sentadas: en ese caso devuelve false.
export async function editar(db, id, { nombre, plazas }) {
  const r = await db
    .prepare(
      `UPDATE mesas SET nombre = ?1, plazas = ?2
       WHERE id = ?3 AND (SELECT COUNT(*) FROM invitados WHERE mesa_id = ?3) <= ?2`,
    )
    .bind(nombre, plazas, id)
    .run();
  return r.meta.changes > 0;
}

// Quien estaba sentado se queda sin mesa.
export async function eliminar(db, id) {
  await db.batch([
    db.prepare("UPDATE invitados SET mesa_id = NULL WHERE mesa_id = ?").bind(id),
    db.prepare("DELETE FROM mesas WHERE id = ?").bind(id),
  ]);
}
