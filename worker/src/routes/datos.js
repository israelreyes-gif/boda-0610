// Copia y borrado de los datos de los invitados (solo los novios).
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import { estadoCierre } from "../cierre/estado.js";
import { reunirDatos } from "../datos/reunir.js";
import { borrarDatosInvitados } from "../datos/borrar.js";

export async function copiar({ db }) {
  return json(await reunirDatos(db));
}

export async function borrar({ request, db }) {
  if ((await leerJson(request)).confirmar !== true) throw new HttpError("Falta la confirmación");
  if (!(await estadoCierre(db)).pasada) throw new HttpError("Solo se puede después de la boda", 409);
  await borrarDatosInvitados(db);
  return json({ ok: true });
}
