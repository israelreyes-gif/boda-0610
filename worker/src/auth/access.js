// Decide quién llama: "novios" (PIN) o "invitado" (código).
import { HttpError } from "../http/errors.js";
import { comprobarLimite, anotarFallo } from "./throttle.js";
import { iguales } from "./compare.js";

function leerCabecera(request, nombre) {
  const valor = request.headers.get(nombre) || "";
  try {
    return decodeURIComponent(valor.replace(/^Bearer\s+/i, "")).trim();
  } catch {
    return "";
  }
}

async function validar(db, tipo, recibido, correcto) {
  await comprobarLimite(db, tipo);
  if (await iguales(recibido, correcto)) return;
  await anotarFallo(db, tipo);
  throw new HttpError(tipo === "pin" ? "PIN incorrecto" : "Código incorrecto", 401);
}

export async function identificar(request, env) {
  if (!env.CODIGO_INVITADOS || !env.PIN_NOVIOS) {
    throw new HttpError("Faltan los secretos en Cloudflare", 503);
  }
  const pin = leerCabecera(request, "X-Api-Key");
  if (pin) {
    await validar(env.DB, "pin", pin, env.PIN_NOVIOS.trim());
    return "novios";
  }
  const codigo = leerCabecera(request, "Authorization");
  if (!codigo) throw new HttpError("Falta el código de acceso", 401);
  await validar(env.DB, "codigo", codigo.toLowerCase(), env.CODIGO_INVITADOS.trim().toLowerCase());
  return "invitado";
}
