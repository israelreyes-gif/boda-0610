// Consultas de la lista de invitados (la que escriben los novios).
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
    .prepare("UPDATE invitados SET nombre = ?, nombre_clave = ?, estado = ?, menu = ?, mensaje = ? WHERE id = ?")
    .bind(nombre, clave, estado, menu, mensaje, id)
    .run();
}

// Añade a la ficha lo respondido: un campo vacío no borra lo que ya había anotado.
export async function sumar(db, id, { estado, menu, mensaje }) {
  await db
    .prepare(
      `UPDATE invitados SET estado = ?1, menu = COALESCE(NULLIF(?2, ''), menu),
         mensaje = COALESCE(NULLIF(?3, ''), mensaje) WHERE id = ?4`,
    )
    .bind(estado, menu, mensaje, id)
    .run();
}

// Deja la ficha exactamente así.
export async function reponer(db, id, { estado, menu, mensaje }) {
  await db
    .prepare("UPDATE invitados SET estado = ?, menu = ?, mensaje = ? WHERE id = ?")
    .bind(estado, menu, mensaje, id)
    .run();
}

export async function eliminar(db, id) {
  await db.prepare("DELETE FROM invitados WHERE id = ?").bind(id).run();
}
