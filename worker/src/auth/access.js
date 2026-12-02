// Decide quién llama: "novios" (PIN) o "invitado" (código).
import { HttpError } from "../http/errors.js";
import { leerCabecera } from "./cabecera.js";
import { comprobarLimite, anotarFallo } from "./throttle.js";
import { esAnterior } from "./anteriores.js";
import { esCodigo } from "./codigo.js";
import { esPin } from "./pin.js";
import { testigoValido } from "./dispositivo.js";
import { comprobarAbierta } from "../cierre/comprobar.js";

const MENSAJES = {
  pin: { mal: "PIN incorrecto", cambiado: "El PIN ha cambiado" },
  codigo: { mal: "Código incorrecto", cambiado: "El código ha cambiado" },
};

async function validar(db, tipo, esBuena, clave, omitirLimite = false) {
  await comprobarLimite(db, tipo, omitirLimite);
  if (await esBuena()) return;
  if (await esAnterior(db, tipo, clave)) throw new HttpError(MENSAJES[tipo].cambiado, 401);
  await anotarFallo(db, tipo);
  throw new HttpError(MENSAJES[tipo].mal, 401);
}

export async function identificar(request, env) {
  if (!env.CODIGO_INVITADOS || !env.PIN_NOVIOS) {
    throw new HttpError("Faltan los secretos en Cloudflare", 503);
  }
  const pin = leerCabecera(request, "X-Api-Key");
  if (pin) {
    // X-Session es la cabecera que el proxy de Netlify ya deja pasar.
    const testigo = leerCabecera(request, "X-Session");
    const confiable = testigo !== "" && (await testigoValido(env.DB, env, testigo));
    await validar(env.DB, "pin", () => esPin(env.DB, env, pin), pin, confiable);
    return "novios";
  }
  const codigo = leerCabecera(request, "Authorization");
  if (!codigo) throw new HttpError("Falta el código de acceso", 401);
  await validar(env.DB, "codigo", () => esCodigo(env.DB, env, codigo), codigo.toLowerCase());
  await comprobarAbierta(env.DB); // con el código bueno, pero ya cerrada
  return "invitado";
}
