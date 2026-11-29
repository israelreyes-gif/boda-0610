// Petición a Drive con el permiso puesto.
import { HttpError } from "../../http/errors.js";
import { tokenActual } from "./token.js";

export async function llamarDrive(env, db, url, opciones = {}, admitidos = []) {
  const token = await tokenActual(env, db);
  const headers = { ...opciones.headers, Authorization: `Bearer ${token}` };
  const respuesta = await fetch(url, { ...opciones, headers });
  if (respuesta.ok || admitidos.includes(respuesta.status)) return respuesta;
  const detalle = (await respuesta.text()).slice(0, 300);
  console.error("Google Drive", respuesta.status, detalle);
  if (detalle.includes("storageQuotaExceeded")) throw new HttpError("El Drive está lleno", 507);
  throw new HttpError("Google Drive no responde", 502);
}
