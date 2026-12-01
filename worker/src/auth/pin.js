// PIN de los novios: el que se haya puesto desde la app o, si no, el de Cloudflare.
// El de la app se guarda sellado. Borrando "pin_novios" vuelve a valer el de Cloudflare.
import { leerPrivado, escribirPrivado } from "../db/privado.js";
import { iguales } from "./compare.js";
import { sellar, coincide, esAntiguo, salDe } from "./sello.js";
import { recordar } from "./anteriores.js";

export async function esPin(db, env, clave) {
  const sello = await leerPrivado(db, "pin_novios");
  if (!sello) return iguales(clave, env.PIN_NOVIOS.trim());
  if (!(await coincide(clave, sello))) return false;
  // Un PIN sellado a la antigua se renueva con la misma sal (los testigos siguen valiendo).
  if (esAntiguo(sello)) await escribirPrivado(db, "pin_novios", await sellar(clave, salDe(sello)));
  return true;
}

// Con qué PIN se firman los testigos: cambia al cambiar el PIN, no al renovar su sello.
export async function referenciaPin(db, env) {
  const sello = await leerPrivado(db, "pin_novios");
  return sello ? salDe(sello) : env.PIN_NOVIOS.trim();
}

// "actual" es el PIN con el que se está haciendo el cambio.
export async function ponerPin(db, actual, nuevo) {
  await recordar(db, "pin", actual);
  await escribirPrivado(db, "pin_novios", await sellar(nuevo));
}
