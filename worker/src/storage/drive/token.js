// Consigue permisos temporales a partir del permiso guardado al conectar.
import { HttpError } from "../../http/errors.js";
import { leerPrivado, borrarPrivado } from "../../db/privado.js";
import { direcciones } from "./direcciones.js";
import { credenciales } from "./credenciales.js";

let guardado = { refresco: "", valor: "", caduca: 0 };

export async function estaConectado(db) {
  return Boolean(await leerPrivado(db, "drive_refresco"));
}

export async function tokenActual(env, db) {
  const refresco = await leerPrivado(db, "drive_refresco");
  if (!refresco) throw new HttpError("Google Drive no está conectado", 503);
  if (guardado.refresco === refresco && Date.now() < guardado.caduca) return guardado.valor;

  const respuesta = await fetch(direcciones(env).token, {
    method: "POST",
    body: new URLSearchParams({ ...credenciales(env), refresh_token: refresco, grant_type: "refresh_token" }),
  });
  const datos = await respuesta.json().catch(() => ({}));
  if (datos.error === "invalid_grant") {
    // El permiso ya no vale: hay que conectar otra vez.
    await borrarPrivado(db, "drive_refresco");
    throw new HttpError("Hay que volver a conectar Google Drive", 503);
  }
  if (!respuesta.ok || !datos.access_token) {
    console.error("Google token", respuesta.status, datos.error);
    throw new HttpError("Google Drive no responde", 502);
  }
  // Se renueva un minuto antes de que caduque.
  guardado = { refresco, valor: datos.access_token, caduca: Date.now() + (datos.expires_in - 60) * 1000 };
  return guardado.valor;
}
