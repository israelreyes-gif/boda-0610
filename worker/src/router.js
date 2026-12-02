// Tabla de rutas: método + ruta → función, y quién puede usarla.
import { HttpError } from "./http/errors.js";
import { verSesion } from "./routes/sesion.js";
import { verClaves, cambiarCodigo, cambiarPin } from "./routes/claves.js";
import { verDetalles, guardarDetalles } from "./routes/detalles.js";
import { confirmar } from "./routes/confirmacion.js";
import { verPortada } from "./routes/portada.js";
import * as invitados from "./routes/invitados.js";
import * as tareas from "./routes/tareas.js";
import { cargarPlan } from "./routes/plan.js";
import * as mesas from "./routes/mesas.js";
import { sentar, levantar } from "./routes/asientos.js";
import * as horario from "./routes/horario.js";
import * as canciones from "./routes/canciones.js";
import { votar, retirar } from "./routes/votos.js";
import * as retos from "./routes/retos.js";
import * as cartas from "./routes/cartas.js";
import { nuevoTestigo } from "./routes/dispositivo.js";
import { verSeguridad } from "./routes/seguridad.js";
import * as cierre from "./routes/cierre.js";
import * as datos from "./routes/datos.js";
import { guardarPresupuesto } from "./routes/presupuesto.js";
import { unirRespuesta, separarRespuesta, descartarRespuesta } from "./routes/respuestas.js";
import { listarFotos } from "./routes/fotos/listar.js";
import { subirFoto } from "./routes/fotos/subir.js";
import { verFoto, verMiniatura } from "./routes/fotos/ver.js";
import { borrarFoto } from "./routes/fotos/borrar.js";
import { verAjustes, guardarAjustes } from "./routes/fotos/ajustes.js";
import { conectarDrive } from "./routes/drive/conectar.js";
import { vueltaDrive } from "./routes/drive/vuelta.js";

// Rutas abiertas: se pueden pedir sin código ni PIN.
const ABIERTAS = { "GET /portada": verPortada, "GET /drive/vuelta": vueltaDrive };

export function rutaAbierta(request, env) {
  const accion = ABIERTAS[`${request.method} ${new URL(request.url).pathname}`];
  return accion && accion({ request, env, db: env.DB });
}

const RUTAS = [
  ["GET", /^\/sesion$/, verSesion],
  ["GET", /^\/detalles$/, verDetalles],
  ["PUT", /^\/detalles$/, guardarDetalles, "novios"],
  ["POST", /^\/dispositivo$/, nuevoTestigo, "novios"],
  ["GET", /^\/seguridad$/, verSeguridad, "novios"],
  ["GET", /^\/cierre$/, cierre.ver, "novios"],
  ["PUT", /^\/cierre$/, cierre.cambiar, "novios"],
  ["GET", /^\/datos$/, datos.copiar, "novios"],
  ["DELETE", /^\/datos$/, datos.borrar, "novios"],
  ["GET", /^\/claves$/, verClaves, "novios"],
  ["PUT", /^\/claves\/codigo$/, cambiarCodigo, "novios"],
  ["PUT", /^\/claves\/pin$/, cambiarPin, "novios"],
  ["POST", /^\/confirmacion$/, confirmar],
  ["GET", /^\/invitados$/, invitados.listar, "novios"],
  ["POST", /^\/invitados$/, invitados.crear, "novios"],
  ["PATCH", /^\/invitados\/(\d+)$/, invitados.cambiar, "novios"],
  ["DELETE", /^\/invitados\/(\d+)$/, invitados.borrar, "novios"],
  ["POST", /^\/respuestas\/(\d+)\/unir$/, unirRespuesta, "novios"],
  ["POST", /^\/respuestas\/(\d+)\/separar$/, separarRespuesta, "novios"],
  ["DELETE", /^\/respuestas\/(\d+)$/, descartarRespuesta, "novios"],
  ["GET", /^\/mesas$/, mesas.listar, "novios"],
  ["POST", /^\/mesas$/, mesas.crear, "novios"],
  ["PUT", /^\/mesas\/(\d+)$/, mesas.editar, "novios"],
  ["DELETE", /^\/mesas\/(\d+)$/, mesas.borrar, "novios"],
  ["PUT", /^\/mesas\/(\d+)\/invitados\/(\d+)$/, sentar, "novios"],
  ["DELETE", /^\/mesas\/(\d+)\/invitados\/(\d+)$/, levantar, "novios"],
  ["GET", /^\/horario$/, horario.ver],
  ["POST", /^\/horario$/, horario.crear, "novios"],
  ["POST", /^\/horario\/ejemplo$/, horario.ejemplo, "novios"],
  ["PUT", /^\/horario\/visible$/, horario.publicar, "novios"],
  ["PUT", /^\/horario\/(\d+)$/, horario.editar, "novios"],
  ["DELETE", /^\/horario\/(\d+)$/, horario.borrar, "novios"],
  ["GET", /^\/canciones\/de\/([^/]+)$/, canciones.ver],
  ["POST", /^\/canciones$/, canciones.pedir],
  ["PUT", /^\/canciones\/abiertas$/, canciones.abrir, "novios"],
  ["DELETE", /^\/canciones\/(\d+)$/, canciones.borrar, "novios"],
  ["PUT", /^\/canciones\/(\d+)\/votos\/([^/]+)$/, votar],
  ["DELETE", /^\/canciones\/(\d+)\/votos\/([^/]+)$/, retirar],
  ["GET", /^\/retos\/de\/([^/]+)$/, retos.ver],
  ["POST", /^\/retos$/, retos.crear, "novios"],
  ["POST", /^\/retos\/ideas$/, retos.ideas, "novios"],
  ["PUT", /^\/retos\/abiertos$/, retos.abrir, "novios"],
  ["PUT", /^\/retos\/(\d+)$/, retos.editar, "novios"],
  ["DELETE", /^\/retos\/(\d+)$/, retos.borrar, "novios"],
  ["GET", /^\/cartas\/de\/([^/]+)$/, cartas.mia],
  ["POST", /^\/cartas$/, cartas.escribir],
  ["GET", /^\/cartas$/, cartas.ver, "novios"],
  ["PUT", /^\/cartas\/abiertas$/, cartas.abrir, "novios"],
  ["PUT", /^\/cartas\/fecha$/, cartas.cambiarFecha, "novios"],
  ["DELETE", /^\/cartas\/(\d+)$/, cartas.borrar, "novios"],
  ["GET", /^\/tareas$/, tareas.listar, "novios"],
  ["POST", /^\/tareas$/, tareas.crear, "novios"],
  ["POST", /^\/tareas\/plan$/, cargarPlan, "novios"],
  ["PUT", /^\/presupuesto$/, guardarPresupuesto, "novios"],
  ["PATCH", /^\/tareas\/(\d+)$/, tareas.cambiar, "novios"],
  ["PUT", /^\/tareas\/(\d+)$/, tareas.editar, "novios"],
  ["DELETE", /^\/tareas\/(\d+)$/, tareas.borrar, "novios"],
  ["GET", /^\/fotos$/, listarFotos],
  ["POST", /^\/fotos$/, subirFoto],
  ["GET", /^\/fotos\/(\d+)$/, verFoto],
  ["GET", /^\/fotos\/(\d+)\/mini$/, verMiniatura],
  ["DELETE", /^\/fotos\/(\d+)$/, borrarFoto, "novios"],
  ["GET", /^\/fotos\/ajustes$/, verAjustes, "novios"],
  ["PUT", /^\/fotos\/ajustes$/, guardarAjustes, "novios"],
  ["POST", /^\/drive\/conectar$/, conectarDrive, "novios"],
];

export async function enrutar(request, env, rol) {
  const { pathname } = new URL(request.url);
  for (const [metodo, patron, accion, requiere] of RUTAS) {
    const partes = pathname.match(patron);
    if (!partes || metodo !== request.method) continue;
    if (requiere && rol !== requiere) throw new HttpError("Solo para los novios", 403);
    return accion({ request, env, db: env.DB, rol, id: Number(partes[1]), otro: Number(partes[2]), partes });
  }
  throw new HttpError("Ruta no encontrada", 404);
}
