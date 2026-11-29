// Datos internos del Worker: nunca se envían tal cual a la app.
export async function leerPrivado(db, clave) {
  const fila = await db.prepare("SELECT valor FROM privado WHERE clave = ?").bind(clave).first();
  return fila?.valor || "";
}

export async function escribirPrivado(db, clave, valor) {
  const sql = `INSERT INTO privado (clave, valor) VALUES (?, ?)
    ON CONFLICT(clave) DO UPDATE SET valor = excluded.valor`;
  await db.prepare(sql).bind(clave, valor).run();
}

export async function borrarPrivado(db, clave) {
  await db.prepare("DELETE FROM privado WHERE clave = ?").bind(clave).run();
}
