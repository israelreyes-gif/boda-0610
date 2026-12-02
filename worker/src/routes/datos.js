// Copia y borrado de los datos de los invitados (solo los novios).
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import { escribirPrivado } from "../db/privado.js";
import { hoy } from "../cartas/fecha.js";
import { estadoCierre } from "../cierre/estado.js";
import { reunirDatos } from "../datos/reunir.js";
import { borrarDatosInvitados } from "../datos/borrar.js";

export async function copiar({ db }) {
  if (!(await estadoCierre(db)).cerrada) throw new HttpError("La copia se puede descargar cuando la app se cierre a los invitados", 409);
  const copia = await reunirDatos(db);
  await escribirPrivado(db, "copia_hecha", hoy()); // desbloquea el borrado
  return json(copia);
}

export async function borrar({ request, db }) {
  if ((await leerJson(request)).confirmar !== true) throw new HttpError("Falta la confirmación");
  if (!(await estadoCierre(db)).pasada) throw new HttpError("Solo se puede después de la boda", 409);
  const { cerrada, copia } = await estadoCierre(db);
  if (!cerrada) throw new HttpError("El borrado se puede hacer cuando la app se cierre a los invitados", 409);
  if (!copia) throw new HttpError("Primero descargad la copia", 409);
  await borrarDatosInvitados(db);
  return json({ ok: true });
}
