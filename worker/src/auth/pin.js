// PIN de los novios: el que se haya puesto desde la app o, si no, el de Cloudflare.
// El de la app se guarda sellado. Borrando "pin_novios" vuelve a valer el de Cloudflare.
import { leerPrivado, escribirPrivado } from "../db/privado.js";
import { iguales } from "./compare.js";
import { sellar, coincide } from "./sello.js";
import { recordar } from "./anteriores.js";

export async function esPin(db, env, clave) {
  const sello = await leerPrivado(db, "pin_novios");
  return sello ? coincide(clave, sello) : iguales(clave, env.PIN_NOVIOS.trim());
}

// "actual" es el PIN con el que se está haciendo el cambio.
export async function ponerPin(db, actual, nuevo) {
  await recordar(db, "pin", actual);
  await escribirPrivado(db, "pin_novios", await sellar(nuevo));
}
