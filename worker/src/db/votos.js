// Corazones: uno por canción y móvil.
export async function poner(db, cancion, movil) {
  await db
    .prepare(
      `INSERT OR IGNORE INTO votos (cancion_id, movil)
       SELECT id, ?2 FROM canciones WHERE id = ?1`,
    )
    .bind(cancion, movil)
    .run();
}

export async function quitar(db, cancion, movil) {
  await db.prepare("DELETE FROM votos WHERE cancion_id = ? AND movil = ?").bind(cancion, movil).run();
}

export function existe(db, cancion) {
  return db.prepare("SELECT 1 FROM canciones WHERE id = ?").bind(cancion).first();
}
