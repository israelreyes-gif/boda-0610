// Consultas de los mensajes a los novios. Uno por móvil.
export const hayDe = async (db, movil) =>
  Boolean(await db.prepare("SELECT 1 FROM cartas WHERE movil = ?").bind(movil).first());

// Un solo mensaje por móvil y con tope, comprobado en la misma consulta.
export async function insertar(db, { texto, firma, movil }, tope) {
  const r = await db
    .prepare(
      `INSERT INTO cartas (texto, firma, movil, creada)
       SELECT ?1, ?2, ?3, ?4 WHERE (SELECT COUNT(*) FROM cartas) < ?5
       ON CONFLICT(movil) DO NOTHING`,
    )
    .bind(texto, firma, movil, Date.now(), tope)
    .run();
  return r.meta.changes > 0;
}

export const contar = async (db) => (await db.prepare("SELECT COUNT(*) AS n FROM cartas").first()).n;

export async function todas(db) {
  const { results } = await db.prepare("SELECT id, texto, firma FROM cartas ORDER BY id").all();
  return results;
}

export async function eliminar(db, id) {
  await db.prepare("DELETE FROM cartas WHERE id = ?").bind(id).run();
}
