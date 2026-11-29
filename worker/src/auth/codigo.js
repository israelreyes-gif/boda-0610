// Código de invitados: el que se haya puesto desde la app o, si no, el de Cloudflare.
// No distingue mayúsculas. Se guarda legible para que los novios puedan consultarlo.
import { leerPrivado, escribirPrivado } from "../db/privado.js";
import { iguales } from "./compare.js";
import { recordar } from "./anteriores.js";

export async function codigoActual(db, env) {
  return (await leerPrivado(db, "codigo_invitados")) || env.CODIGO_INVITADOS.trim();
}

export async function esCodigo(db, env, clave) {
  return iguales(clave.toLowerCase(), (await codigoActual(db, env)).toLowerCase());
}

export async function ponerCodigo(db, env, nuevo) {
  await recordar(db, "codigo", (await codigoActual(db, env)).toLowerCase());
  await escribirPrivado(db, "codigo_invitados", nuevo);
}
