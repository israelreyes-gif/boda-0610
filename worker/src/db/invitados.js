// Consultas de invitados.
export async function todos(db) {
  const { results } = await db
    .prepare("SELECT id, nombre, estado, menu, mensaje FROM invitados ORDER BY nombre_clave")
    .all();
  return results;
}

// Devuelve false si el nombre ya estaba en la lista.
export async function insertar(db, nombre, clave) {
  const r = await db
    .prepare("INSERT OR IGNORE INTO invitados (nombre, nombre_clave) VALUES (?, ?)")
    .bind(nombre, clave)
    .run();
  return r.meta.changes > 0;
}

export async function responder(db, { nombre, clave, estado, menu, mensaje }) {
  await db
    .prepare(
      `INSERT INTO invitados (nombre, nombre_clave, estado, menu, mensaje) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(nombre_clave) DO UPDATE SET
         estado = excluded.estado, menu = excluded.menu, mensaje = excluded.mensaje`,
    )
    .bind(nombre, clave, estado, menu, mensaje)
    .run();
}

export async function ponerEstado(db, id, estado) {
  const r = await db.prepare("UPDATE invitados SET estado = ? WHERE id = ?").bind(estado, id).run();
  return r.meta.changes > 0;
}

export async function eliminar(db, id) {
  await db.prepare("DELETE FROM invitados WHERE id = ?").bind(id).run();
}
