// Consultas de la lista de invitados (la que escriben los novios).
// Solo quien viene conserva su mesa: cada cambio de estado lo aplica.
export async function todos(db) {
  const { results } = await db
    .prepare("SELECT id, nombre, estado, menu, mensaje FROM invitados ORDER BY nombre_clave")
    .all();
  return results;
}

export function uno(db, id) {
  return db.prepare("SELECT id, nombre FROM invitados WHERE id = ?").bind(id).first();
}

export function porClave(db, clave) {
  return db.prepare("SELECT id, nombre FROM invitados WHERE nombre_clave = ?").bind(clave).first();
}

// Devuelve false si el nombre ya estaba en la lista.
export async function insertar(db, nombre, clave) {
  const r = await db
    .prepare("INSERT OR IGNORE INTO invitados (nombre, nombre_clave) VALUES (?, ?)")
    .bind(nombre, clave)
    .run();
  return r.meta.changes > 0;
}

export async function editar(db, id, { nombre, clave, estado, menu, mensaje }) {
  await db
    .prepare(
      `UPDATE invitados SET nombre = ?1, nombre_clave = ?2, estado = ?3, menu = ?4, mensaje = ?5,
         mesa_id = CASE WHEN ?3 = 'si' THEN mesa_id END WHERE id = ?6`,
    )
    .bind(nombre, clave, estado, menu, mensaje, id)
    .run();
}

// Añade a la ficha lo respondido: un campo vacío no borra lo que ya había anotado.
export async function sumar(db, id, { estado, menu, mensaje }) {
  await db
    .prepare(
      `UPDATE invitados SET estado = ?1, menu = COALESCE(NULLIF(?2, ''), menu),
         mensaje = COALESCE(NULLIF(?3, ''), mensaje),
         mesa_id = CASE WHEN ?1 = 'si' THEN mesa_id END WHERE id = ?4`,
    )
    .bind(estado, menu, mensaje, id)
    .run();
}

// Deja la ficha exactamente así.
export async function reponer(db, id, { estado, menu, mensaje }) {
  await db
    .prepare(
      `UPDATE invitados SET estado = ?1, menu = ?2, mensaje = ?3,
         mesa_id = CASE WHEN ?1 = 'si' THEN mesa_id END WHERE id = ?4`,
    )
    .bind(estado, menu, mensaje, id)
    .run();
}

export async function eliminar(db, id) {
  await db.prepare("DELETE FROM invitados WHERE id = ?").bind(id).run();
}
