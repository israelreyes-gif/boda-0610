// Quién se sienta en cada mesa. Solo se sienta quien ha confirmado.
export async function confirmados(db) {
  const { results } = await db
    .prepare("SELECT id, nombre, menu, mesa_id AS mesa FROM invitados WHERE estado = 'si' ORDER BY nombre_clave")
    .all();
  return results;
}

// En una sola consulta, para que dos móviles a la vez no llenen de más una mesa.
export async function ocupar(db, mesa, invitado) {
  const r = await db
    .prepare(
      `UPDATE invitados SET mesa_id = ?1
       WHERE id = ?2 AND estado = 'si'
         AND (SELECT COUNT(*) FROM invitados WHERE mesa_id = ?1 AND id <> ?2)
           < (SELECT plazas FROM mesas WHERE id = ?1)`,
    )
    .bind(mesa, invitado)
    .run();
  return r.meta.changes > 0;
}

export function haConfirmado(db, invitado) {
  return db.prepare("SELECT 1 FROM invitados WHERE id = ? AND estado = 'si'").bind(invitado).first();
}

export async function dejar(db, mesa, invitado) {
  await db.prepare("UPDATE invitados SET mesa_id = NULL WHERE id = ? AND mesa_id = ?").bind(invitado, mesa).run();
}
