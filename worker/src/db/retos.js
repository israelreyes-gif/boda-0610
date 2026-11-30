// Consultas de los retos de fotos.

// "fotos": cuántas hay de cada reto. "mia": la última subida desde este móvil.
export async function todos(db, movil) {
  const { results } = await db
    .prepare(
      `SELECT r.id, r.texto, COUNT(f.id) AS fotos, MAX(CASE WHEN f.movil = ? THEN f.id END) AS mia
       FROM retos r LEFT JOIN fotos f ON f.reto_id = r.id
       GROUP BY r.id ORDER BY r.id`,
    )
    .bind(movil)
    .all();
  return results;
}

export const existe = (db, id) => db.prepare("SELECT 1 FROM retos WHERE id = ?").bind(id).first();

// Con tope, comprobado en la misma consulta.
export async function insertar(db, texto, tope) {
  const r = await db
    .prepare("INSERT INTO retos (texto) SELECT ?1 WHERE (SELECT COUNT(*) FROM retos) < ?2")
    .bind(texto, tope)
    .run();
  return r.meta.changes > 0;
}

// Solo si todavía no hay ninguno.
export async function insertarSiVacio(db, textos) {
  const valores = textos.map((_, n) => `(?${n + 1})`).join(", ");
  await db
    .prepare(
      `WITH ideas(texto) AS (VALUES ${valores})
       INSERT INTO retos (texto) SELECT texto FROM ideas WHERE NOT EXISTS (SELECT 1 FROM retos)`,
    )
    .bind(...textos)
    .run();
}

export async function cambiar(db, id, texto) {
  const r = await db.prepare("UPDATE retos SET texto = ? WHERE id = ?").bind(texto, id).run();
  return r.meta.changes > 0;
}

// Sus fotos se quedan en el álbum, ya sin reto.
export async function eliminar(db, id) {
  await db.batch([
    db.prepare("UPDATE fotos SET reto_id = NULL WHERE reto_id = ?").bind(id),
    db.prepare("DELETE FROM retos WHERE id = ?").bind(id),
  ]);
}
