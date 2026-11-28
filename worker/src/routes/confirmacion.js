// Un invitado confirma (o no) su asistencia.
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import { limpiar, claveNombre } from "../lib/texto.js";
import { responder } from "../db/invitados.js";

export async function confirmar({ request, db }) {
  const datos = await leerJson(request);
  const nombre = limpiar(datos.nombre, 80);
  if (nombre.length < 2) throw new HttpError("Escribe tu nombre y apellidos");
  if (typeof datos.asiste !== "boolean") throw new HttpError("Indica si vas a asistir");
  await responder(db, {
    nombre,
    clave: claveNombre(nombre),
    estado: datos.asiste ? "si" : "no",
    menu: limpiar(datos.menu, 200),
    mensaje: limpiar(datos.mensaje, 500),
  });
  return json({ ok: true });
}
