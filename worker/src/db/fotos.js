// Lista de fotos (las imágenes están en el almacén; aquí solo las referencias).
export async function insertar(db, { ref, miniRef, bytes }) {
  await db
    .prepare("INSERT INTO fotos (ref, mini_ref, bytes, creada) VALUES (?, ?, ?, ?)")
    .bind(ref, miniRef, bytes, Date.now())
    .run();
}

// Las más nuevas primero; "antes" es el último número que ya se tiene.
export async function pagina(db, antes, cuantas) {
  const { results } = await db
    .prepare("SELECT id FROM fotos WHERE id < ? ORDER BY id DESC LIMIT ?")
    .bind(antes, cuantas)
    .all();
  return results;
}

export function una(db, id) {
  return db.prepare("SELECT ref, mini_ref AS miniRef FROM fotos WHERE id = ?").bind(id).first();
}

export function totales(db) {
  return db.prepare("SELECT COUNT(*) AS cuantas, COALESCE(SUM(bytes), 0) AS bytes FROM fotos").first();
}

export async function eliminar(db, id) {
  await db.prepare("DELETE FROM fotos WHERE id = ?").bind(id).run();
}
