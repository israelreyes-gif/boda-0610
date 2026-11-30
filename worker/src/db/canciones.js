// Consultas de las canciones pedidas.

// La misma canción: igual título y mismo artista (o sin artista en alguna de las dos).
const IGUAL = "titulo_clave = ?1 AND (?2 = '' OR artista_clave = '' OR artista_clave = ?2)";

export async function todas(db, movil) {
  const { results } = await db
    .prepare(
      `SELECT c.id, c.titulo, c.artista, c.quien, c.enlace, COUNT(v.movil) AS votos, MAX(v.movil = ?) AS mia
       FROM canciones c LEFT JOIN votos v ON v.cancion_id = c.id
       GROUP BY c.id ORDER BY votos DESC, c.id`,
    )
    .bind(movil)
    .all();
  return results.map((c) => ({ ...c, mia: Boolean(c.mia) }));
}

export async function igual(db, { tituloClave, artistaClave }) {
  return db
    .prepare(`SELECT id FROM canciones WHERE ${IGUAL} ORDER BY artista_clave = ?2 DESC, id LIMIT 1`)
    .bind(tituloClave, artistaClave)
    .first();
}

// En una sola consulta: sin repetidas y con un tope por móvil y en total.
export async function insertar(db, c, topeMovil, topeTotal) {
  const r = await db
    .prepare(
      `INSERT INTO canciones (titulo_clave, artista_clave, titulo, artista, quien, movil, enlace)
       SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?9
       WHERE NOT EXISTS (SELECT 1 FROM canciones WHERE ${IGUAL})
         AND (SELECT COUNT(*) FROM canciones WHERE movil = ?6) < ?7
         AND (SELECT COUNT(*) FROM canciones) < ?8`,
    )
    .bind(c.tituloClave, c.artistaClave, c.titulo, c.artista, c.quien, c.movil, topeMovil, topeTotal, c.enlace)
    .run();
  return r.meta.changes > 0;
}

// Las pedidas antes de que el enlace fuera obligatorio lo reciben al repetirse.
export async function completarEnlace(db, id, enlace) {
  await db.prepare("UPDATE canciones SET enlace = ? WHERE id = ? AND enlace = ''").bind(enlace, id).run();
}

export async function eliminar(db, id) {
  await db.batch([
    db.prepare("DELETE FROM votos WHERE cancion_id = ?").bind(id),
    db.prepare("DELETE FROM canciones WHERE id = ?").bind(id),
  ]);
}
