// Freno a quien prueba claves a lo loco.
import { HttpError } from "../http/errors.js";

const VENTANA_MS = 15 * 60 * 1000;
const MAXIMOS = { pin: 10, codigo: 100 };

export async function comprobarLimite(db, tipo) {
  const desde = Date.now() - VENTANA_MS;
  const fila = await db
    .prepare("SELECT COUNT(*) AS n FROM intentos WHERE tipo = ? AND momento > ?")
    .bind(tipo, desde)
    .first();
  if (fila.n >= MAXIMOS[tipo]) {
    throw new HttpError("Demasiados intentos. Espera 15 minutos.", 429);
  }
}

export async function anotarFallo(db, tipo) {
  await db.batch([
    db.prepare("DELETE FROM intentos WHERE momento <= ?").bind(Date.now() - VENTANA_MS),
    db.prepare("INSERT INTO intentos (tipo, momento) VALUES (?, ?)").bind(tipo, Date.now()),
  ]);
}
