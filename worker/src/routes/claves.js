// Cambiar el código de invitados y el PIN (solo los novios).
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import { leerCabecera } from "../auth/cabecera.js";
import { codigoActual, ponerCodigo } from "../auth/codigo.js";
import { esPin, ponerPin } from "../auth/pin.js";
import { escribirPrivado } from "../db/privado.js";
import { hoy } from "../cartas/fecha.js";

const IGUALES = "El código y el PIN no pueden ser iguales";

async function leerClave(request, campo, nombre, minimo) {
  const valor = (await leerJson(request))[campo];
  const clave = typeof valor === "string" ? valor.trim() : "";
  if (clave.length < minimo || clave.length > 40) {
    throw new HttpError(`${nombre} debe tener entre ${minimo} y 40 caracteres`);
  }
  return clave;
}

export async function verClaves({ db, env }) {
  return json({ codigo: await codigoActual(db, env) });
}

export async function cambiarCodigo({ request, db, env }) {
  const nuevo = await leerClave(request, "codigo", "El código", 4);
  if ((await esPin(db, env, nuevo)) || (await esPin(db, env, nuevo.toLowerCase()))) throw new HttpError(IGUALES);
  await ponerCodigo(db, env, nuevo);
  await escribirPrivado(db, "codigo_cambiado", hoy()); // el aviso de después de la boda deja de insistir
  return json({ ok: true });
}

export async function cambiarPin({ request, db, env }) {
  const actual = leerCabecera(request, "X-Api-Key");
  const nuevo = await leerClave(request, "pin", "El PIN", 8);
  if (nuevo.toLowerCase() === (await codigoActual(db, env)).toLowerCase()) throw new HttpError(IGUALES);
  await ponerPin(db, actual, nuevo);
  return json({ ok: true });
}
