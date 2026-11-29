// Guarda una clave de forma que no se pueda leer: "sal:huella".
import { iguales } from "./compare.js";

const aHex = (bytes) => [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");

async function huella(texto) {
  const datos = new TextEncoder().encode(texto);
  return aHex(new Uint8Array(await crypto.subtle.digest("SHA-256", datos)));
}

export async function sellar(texto, sal = aHex(crypto.getRandomValues(new Uint8Array(16)))) {
  return `${sal}:${await huella(`${sal}:${texto}`)}`;
}

export async function coincide(texto, sello) {
  return iguales(await sellar(texto, sello.split(":")[0]), sello);
}
