// Consultas de los detalles de la boda.
export async function leerAjustes(db) {
  const { results } = await db.prepare("SELECT clave, valor FROM ajustes").all();
  return Object.fromEntries(results.map((f) => [f.clave, f.valor]));
}

export async function escribirAjustes(db, ajustes) {
  const sql = `INSERT INTO ajustes (clave, valor) VALUES (?, ?)
    ON CONFLICT(clave) DO UPDATE SET valor = excluded.valor`;
  await db.batch(Object.entries(ajustes).map(([k, v]) => db.prepare(sql).bind(k, v)));
}
