// Freno a quien prueba claves a lo loco.
import { HttpError } from "../http/errors.js";

const VENTANA_MS = 15 * 60 * 1000;
const GUARDADOS_MS = 24 * 60 * 60 * 1000; // se guardan un día para avisar a los novios
const MAXIMO_CODIGO = 100;
// PIN: espera tras cada fallo seguido (en segundos). Los tres primeros salen gratis.
const ESPERAS_PIN = [0, 0, 0, 0, 5, 15, 30, 60, 120, 300, 900];

const textoEspera = (segundos) =>
  segundos < 60 ? `${segundos} segundos` : `${Math.ceil(segundos / 60)} minutos`;

// "omitir": los móviles de confianza de los novios no esperan.
export async function comprobarLimite(db, tipo, omitir = false) {
  if (omitir) return;
  const ahora = Date.now();
  const { n, ultimo } = await db
    .prepare("SELECT COUNT(*) AS n, MAX(momento) AS ultimo FROM intentos WHERE tipo = ? AND momento > ?")
    .bind(tipo, ahora - VENTANA_MS)
    .first();
  if (tipo === "codigo") {
    if (n >= MAXIMO_CODIGO) throw new HttpError("Demasiados intentos. Espera 15 minutos.", 429);
    return;
  }
  const espera = ESPERAS_PIN[Math.min(n, ESPERAS_PIN.length - 1)] * 1000;
  const falta = ultimo + espera - ahora;
  if (n && falta > 0) {
    throw new HttpError(`Demasiados intentos. Espera ${textoEspera(Math.ceil(falta / 1000))}.`, 429);
  }
}

export async function anotarFallo(db, tipo) {
  await db.batch([
    db.prepare("DELETE FROM intentos WHERE momento <= ?").bind(Date.now() - GUARDADOS_MS),
    db.prepare("INSERT INTO intentos (tipo, momento) VALUES (?, ?)").bind(tipo, Date.now()),
  ]);
}

export async function fallosDelDia(db, tipo) {
  const fila = await db
    .prepare("SELECT COUNT(*) AS n FROM intentos WHERE tipo = ? AND momento > ?")
    .bind(tipo, Date.now() - GUARDADOS_MS)
    .first();
  return fila.n;
}
