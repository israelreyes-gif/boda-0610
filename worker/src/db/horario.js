// Consultas de los momentos del día de la boda.
const CAMPOS = ["hora", "titulo", "lugar", "dibujo"];
const LISTA = CAMPOS.join(", ");
const HUECOS = `(${CAMPOS.map(() => "?").join(", ")})`;
const valores = (momento) => CAMPOS.map((c) => momento[c]);

export async function todos(db) {
  const { results } = await db.prepare(`SELECT id, ${LISTA} FROM horario`).all();
  return results;
}

export async function insertar(db, momento) {
  await db.prepare(`INSERT INTO horario (${LISTA}) VALUES ${HUECOS}`).bind(...valores(momento)).run();
}

// Todos de una vez, y solo si no hay ninguno. Devuelve cuántos ha añadido.
export async function insertarSiVacio(db, momentos) {
  const r = await db
    .prepare(
      `INSERT INTO horario (${LISTA})
       SELECT * FROM (VALUES ${momentos.map(() => HUECOS).join(", ")})
       WHERE NOT EXISTS (SELECT 1 FROM horario)`,
    )
    .bind(...momentos.flatMap(valores))
    .run();
  return r.meta.changes;
}

export async function editar(db, id, momento) {
  const r = await db
    .prepare(`UPDATE horario SET ${CAMPOS.map((c) => `${c} = ?`).join(", ")} WHERE id = ?`)
    .bind(...valores(momento), id)
    .run();
  return r.meta.changes > 0;
}

export async function eliminar(db, id) {
  await db.prepare("DELETE FROM horario WHERE id = ?").bind(id).run();
}
