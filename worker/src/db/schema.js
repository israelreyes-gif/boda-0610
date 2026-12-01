// Crea las tablas si no existen (no hace falta ejecutar SQL a mano).
import { migrar } from "./migraciones.js";

const TABLAS = [
  `CREATE TABLE IF NOT EXISTS ajustes (clave TEXT PRIMARY KEY, valor TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS invitados (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    nombre_clave TEXT NOT NULL UNIQUE,
    estado TEXT NOT NULL DEFAULT 'pendiente',
    menu TEXT NOT NULL DEFAULT '',
    mensaje TEXT NOT NULL DEFAULT '',
    mesa_id INTEGER
  )`,
  `CREATE TABLE IF NOT EXISTS mesas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    plazas INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS respuestas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    nombre_clave TEXT NOT NULL UNIQUE,
    estado TEXT NOT NULL,
    menu TEXT NOT NULL DEFAULT '',
    mensaje TEXT NOT NULL DEFAULT '',
    invitado_id INTEGER,
    separada INTEGER NOT NULL DEFAULT 0,
    momento INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS tareas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    fecha TEXT NOT NULL DEFAULT '',
    hecha INTEGER NOT NULL DEFAULT 0,
    notas TEXT NOT NULL DEFAULT '',
    enlace TEXT NOT NULL DEFAULT '',
    proveedor TEXT NOT NULL DEFAULT '',
    telefono TEXT NOT NULL DEFAULT '',
    coste INTEGER NOT NULL DEFAULT 0,
    pagado INTEGER NOT NULL DEFAULT 0,
    fecha_pago TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE TABLE IF NOT EXISTS horario (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    hora TEXT NOT NULL,
    titulo TEXT NOT NULL,
    lugar TEXT NOT NULL DEFAULT '',
    dibujo TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS canciones (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    artista TEXT NOT NULL DEFAULT '',
    quien TEXT NOT NULL DEFAULT '',
    titulo_clave TEXT NOT NULL,
    artista_clave TEXT NOT NULL DEFAULT '',
    movil TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS votos (cancion_id INTEGER NOT NULL, movil TEXT NOT NULL, PRIMARY KEY (cancion_id, movil))`,
  `CREATE TABLE IF NOT EXISTS retos (id INTEGER PRIMARY KEY AUTOINCREMENT, texto TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS cartas (id INTEGER PRIMARY KEY AUTOINCREMENT, texto TEXT NOT NULL, firma TEXT NOT NULL,
    movil TEXT NOT NULL UNIQUE, creada INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS intentos (tipo TEXT NOT NULL, momento INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS privado (clave TEXT PRIMARY KEY, valor TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS fotos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ref TEXT NOT NULL,
    mini_ref TEXT NOT NULL,
    bytes INTEGER NOT NULL,
    creada INTEGER NOT NULL
  )`,
];

let listo = false;

export async function asegurarEsquema(db) {
  if (listo) return;
  await db.batch(TABLAS.map((sql) => db.prepare(sql)));
  await migrar(db);
  listo = true;
}
