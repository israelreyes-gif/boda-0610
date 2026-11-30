// Columnas añadidas después de crear una tabla. Los datos que ya hay se conservan.
const COLUMNAS = [
  ["invitados", "mesa_id", "INTEGER"],
  ["fotos", "reto_id", "INTEGER"],
  ["fotos", "movil", "TEXT NOT NULL DEFAULT ''"],
  ["canciones", "enlace", "TEXT NOT NULL DEFAULT ''"],
  ["tareas", "notas", "TEXT NOT NULL DEFAULT ''"],
  ["tareas", "enlace", "TEXT NOT NULL DEFAULT ''"],
  ["tareas", "proveedor", "TEXT NOT NULL DEFAULT ''"],
  ["tareas", "telefono", "TEXT NOT NULL DEFAULT ''"],
  ["tareas", "coste", "INTEGER NOT NULL DEFAULT 0"],
  ["tareas", "pagado", "INTEGER NOT NULL DEFAULT 0"],
  ["tareas", "fecha_pago", "TEXT NOT NULL DEFAULT ''"],
];

export async function migrar(db) {
  for (const [tabla, columna, tipo] of COLUMNAS) {
    const { results } = await db.prepare(`PRAGMA table_info(${tabla})`).all();
    if (results.some((c) => c.name === columna)) continue;
    try {
      await db.prepare(`ALTER TABLE ${tabla} ADD COLUMN ${columna} ${tipo}`).run();
    } catch (e) {
      // Otra petición la acaba de añadir.
      if (!String(e.message).includes("duplicate column")) throw e;
    }
  }
}
