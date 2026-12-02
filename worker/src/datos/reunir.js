// Copia de los datos de la boda para que los novios se la guarden.
// No incluye los identificadores de móvil: no sirven de nada fuera de la app.
import { detallesActuales } from "../routes/detalles.js";
import { lectura } from "../cartas/fecha.js";

const CONSULTAS = {
  invitados: "SELECT id, nombre, estado, menu, mensaje, mesa_id FROM invitados ORDER BY nombre_clave",
  respuestas: "SELECT id, nombre, estado, menu, mensaje, invitado_id, separada, momento FROM respuestas ORDER BY id",
  mesas: "SELECT id, nombre, plazas FROM mesas ORDER BY id",
  canciones: `SELECT c.id, c.titulo, c.artista, c.quien, c.enlace, COUNT(v.movil) AS votos
    FROM canciones c LEFT JOIN votos v ON v.cancion_id = c.id GROUP BY c.id ORDER BY c.id`,
  retos: "SELECT id, texto FROM retos ORDER BY id",
  horario: "SELECT id, hora, titulo, lugar FROM horario ORDER BY hora, id",
  tareas: "SELECT * FROM tareas ORDER BY id",
};

export async function reunirDatos(db) {
  const copia = { creada: new Date().toISOString(), detalles: await detallesActuales(db) };
  for (const [nombre, sql] of Object.entries(CONSULTAS)) {
    copia[nombre] = (await db.prepare(sql).all()).results;
  }
  // Los mensajes sorpresa solo salen cuando ya se pueden leer.
  const { legible } = await lectura(db);
  copia.cartas = legible ? (await db.prepare("SELECT id, texto, firma, creada FROM cartas ORDER BY id").all()).results : [];
  copia.cartasSinLeer = legible ? 0 : (await db.prepare("SELECT COUNT(*) AS n FROM cartas").first()).n;
  return copia;
}
