// Testigo de un móvil de los novios: "id.firma". Con él no se espera tras fallos ajenos,
// pero el PIN sigue haciendo falta. Deja de valer en cuanto cambia el PIN.
import { leerPrivado } from "../db/privado.js";
import { referenciaPin } from "./pin.js";
import { iguales } from "./compare.js";

const aHex = (bytes) => [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");

async function claveDeFirma(db) {
  const guardada = await leerPrivado(db, "clave_dispositivos");
  if (guardada) return guardada;
  const nueva = aHex(crypto.getRandomValues(new Uint8Array(32)));
  // Si otra petición la creó a la vez, vale la suya.
  await db.prepare("INSERT INTO privado (clave, valor) VALUES (?, ?) ON CONFLICT(clave) DO NOTHING").bind("clave_dispositivos", nueva).run();
  return leerPrivado(db, "clave_dispositivos");
}

async function firmar(db, env, id) {
  const referencia = await referenciaPin(db, env);
  const clave = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(await claveDeFirma(db)), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const firma = await crypto.subtle.sign("HMAC", clave, new TextEncoder().encode(`${id}:${referencia}`));
  return aHex(new Uint8Array(firma));
}

export async function crearTestigo(db, env) {
  const id = aHex(crypto.getRandomValues(new Uint8Array(16)));
  return `${id}.${await firmar(db, env, id)}`;
}

export async function testigoValido(db, env, testigo) {
  const [id, firma] = testigo.split(".");
  if (!/^[0-9a-f]{32}$/.test(id || "") || !/^[0-9a-f]{64}$/.test(firma || "")) return false;
  return iguales(firma, await firmar(db, env, id));
}
