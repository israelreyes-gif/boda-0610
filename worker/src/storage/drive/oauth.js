// Conectar la cuenta de Google: pedir permiso y guardar la respuesta.
import { HttpError } from "../../http/errors.js";
import { escribirPrivado, leerPrivado, borrarPrivado } from "../../db/privado.js";
import { direcciones } from "./direcciones.js";
import { credenciales } from "./credenciales.js";
import { prepararCarpetas } from "./carpetas.js";

// Solo deja ver y tocar los archivos que crea esta app.
const PERMISO = "https://www.googleapis.com/auth/drive.file";
const DIEZ_MINUTOS = 10 * 60 * 1000;

export async function urlConexion(env, db) {
  const { client_id } = credenciales(env);
  const clave = crypto.randomUUID();
  await escribirPrivado(db, "drive_estado", `${clave} ${Date.now() + DIEZ_MINUTOS}`);
  const parametros = new URLSearchParams({
    client_id,
    redirect_uri: env.URL_VUELTA,
    response_type: "code",
    scope: PERMISO,
    access_type: "offline",
    prompt: "consent",
    state: clave,
  });
  return `${direcciones(env).permiso}?${parametros}`;
}

// La clave solo vale una vez y durante diez minutos.
async function comprobarEstado(db, recibido) {
  const [clave, caduca] = (await leerPrivado(db, "drive_estado")).split(" ");
  if (!clave || recibido !== clave || Date.now() > Number(caduca)) {
    throw new HttpError("El enlace ha caducado. Pulsa «Conectar» otra vez.");
  }
  await borrarPrivado(db, "drive_estado");
}

export async function conectar(env, db, { code, state }) {
  await comprobarEstado(db, state);
  if (!code) throw new HttpError("No se ha dado el permiso");
  const respuesta = await fetch(direcciones(env).token, {
    method: "POST",
    body: new URLSearchParams({
      ...credenciales(env),
      code,
      redirect_uri: env.URL_VUELTA,
      grant_type: "authorization_code",
    }),
  });
  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok || !datos.refresh_token) {
    console.error("Google conexión", respuesta.status, datos.error);
    throw new HttpError("Google no ha aceptado la conexión. Revisa los secretos.", 502);
  }
  if (!String(datos.scope).split(" ").includes(PERMISO)) {
    throw new HttpError("Falta marcar la casilla del permiso de Drive. Pulsa «Conectar» otra vez.");
  }
  await escribirPrivado(db, "drive_refresco", datos.refresh_token);
  try {
    await prepararCarpetas(env, db);
  } catch (e) {
    await borrarPrivado(db, "drive_refresco");
    throw new HttpError("No se pudo crear la carpeta. ¿Está activada la API de Google Drive?", e.status || 502);
  }
}
