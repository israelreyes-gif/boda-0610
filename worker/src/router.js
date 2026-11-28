// Tabla de rutas: método + ruta → función, y quién puede usarla.
import { HttpError } from "./http/errors.js";
import { verSesion } from "./routes/sesion.js";
import { verDetalles, guardarDetalles } from "./routes/detalles.js";
import { confirmar } from "./routes/confirmacion.js";
import * as invitados from "./routes/invitados.js";
import * as tareas from "./routes/tareas.js";

const RUTAS = [
  ["GET", /^\/sesion$/, verSesion],
  ["GET", /^\/detalles$/, verDetalles],
  ["PUT", /^\/detalles$/, guardarDetalles, "novios"],
  ["POST", /^\/confirmacion$/, confirmar],
  ["GET", /^\/invitados$/, invitados.listar, "novios"],
  ["POST", /^\/invitados$/, invitados.crear, "novios"],
  ["PATCH", /^\/invitados\/(\d+)$/, invitados.cambiar, "novios"],
  ["DELETE", /^\/invitados\/(\d+)$/, invitados.borrar, "novios"],
  ["GET", /^\/tareas$/, tareas.listar, "novios"],
  ["POST", /^\/tareas$/, tareas.crear, "novios"],
  ["PATCH", /^\/tareas\/(\d+)$/, tareas.cambiar, "novios"],
  ["DELETE", /^\/tareas\/(\d+)$/, tareas.borrar, "novios"],
];

export async function enrutar(request, env, rol) {
  const { pathname } = new URL(request.url);
  for (const [metodo, patron, accion, requiere] of RUTAS) {
    const partes = pathname.match(patron);
    if (!partes || metodo !== request.method) continue;
    if (requiere && rol !== requiere) throw new HttpError("Solo para los novios", 403);
    return accion({ request, db: env.DB, rol, id: Number(partes[1]) });
  }
  throw new HttpError("Ruta no encontrada", 404);
}
