// Consultas de las respuestas que envían los invitados.
const CAMPOS = "id, nombre, nombre_clave AS clave, estado, menu, mensaje, invitado_id AS invitadoId, separada";

// Una por nombre: si se vuelve a responder, se cambia la anterior (y sigue unida).
export function guardar(db, { nombre, clave, estado, menu, mensaje }) {
  return db
    .prepare(
      `INSERT INTO respuestas (nombre, nombre_clave, estado, menu, mensaje, momento) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(nombre_clave) DO UPDATE SET nombre = excluded.nombre, estado = excluded.estado,
         menu = excluded.menu, mensaje = excluded.mensaje, momento = excluded.momento
       RETURNING ${CAMPOS}`,
    )
    .bind(nombre, clave, estado, menu, mensaje, Date.now())
    .first();
}

export function una(db, id) {
  return db.prepare(`SELECT ${CAMPOS} FROM respuestas WHERE id = ?`).bind(id).first();
}

export function porClave(db, clave) {
  return db.prepare(`SELECT ${CAMPOS} FROM respuestas WHERE nombre_clave = ?`).bind(clave).first();
}

export function ultimaDe(db, invitadoId) {
  return db
    .prepare(`SELECT ${CAMPOS} FROM respuestas WHERE invitado_id = ? ORDER BY momento DESC, id DESC LIMIT 1`)
    .bind(invitadoId)
    .first();
}

export async function todas(db) {
  const { results } = await db.prepare(`SELECT ${CAMPOS} FROM respuestas ORDER BY momento, id`).all();
  return results;
}

export async function vincular(db, id, invitadoId) {
  await db.prepare("UPDATE respuestas SET invitado_id = ?, separada = 0 WHERE id = ?").bind(invitadoId, id).run();
}

// "separada" evita que se vuelva a unir sola por tener el mismo nombre.
export async function desvincular(db, id) {
  await db.prepare("UPDATE respuestas SET invitado_id = NULL, separada = 1 WHERE id = ?").bind(id).run();
}

export async function eliminar(db, id) {
  await db.prepare("DELETE FROM respuestas WHERE id = ?").bind(id).run();
}

export async function eliminarDe(db, invitadoId) {
  await db.prepare("DELETE FROM respuestas WHERE invitado_id = ?").bind(invitadoId).run();
}
