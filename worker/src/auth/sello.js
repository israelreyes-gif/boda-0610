// Guarda una clave de forma que no se pueda leer.
//  - "sellar": lenta a propósito (PBKDF2), para el PIN: "pbkdf2$vueltas$sal$huella".
//  - "sellarRapido": SHA-256, "sal:huella". Solo para las claves antiguas, que ya no valen
//    y se comprueban de golpe (hasta diez por intento); y para leer sellos de antes.
import { iguales } from "./compare.js";

// El PIN se comprueba en cada petición de los novios: más vueltas gastarían demasiada CPU.
const VUELTAS = 20_000;

const aHex = (bytes) => [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
const nuevaSal = () => aHex(crypto.getRandomValues(new Uint8Array(16)));
const codificar = (texto) => new TextEncoder().encode(texto);

async function huellaRapida(texto) {
  return aHex(new Uint8Array(await crypto.subtle.digest("SHA-256", codificar(texto))));
}

async function huellaLenta(texto, sal, vueltas) {
  const base = await crypto.subtle.importKey("raw", codificar(texto), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: codificar(sal), iterations: vueltas },
    base,
    256,
  );
  return aHex(new Uint8Array(bits));
}

export async function sellarRapido(texto, sal = nuevaSal()) {
  return `${sal}:${await huellaRapida(`${sal}:${texto}`)}`;
}

export async function sellar(texto, sal = nuevaSal()) {
  return `pbkdf2$${VUELTAS}$${sal}$${await huellaLenta(texto, sal, VUELTAS)}`;
}

const esLento = (sello) => sello.startsWith("pbkdf2$");

// La sal no cambia al renovar el sello, así que sirve para reconocer "este mismo PIN".
export const salDe = (sello) => (esLento(sello) ? sello.split("$")[2] : sello.split(":")[0]);

// ¿Está sellado a la antigua? Entonces conviene volver a sellarlo.
export const esAntiguo = (sello) => !esLento(sello);

export async function coincide(texto, sello) {
  if (!esLento(sello)) return iguales(await sellarRapido(texto, salDe(sello)), sello);
  const [, vueltas, sal, huella] = sello.split("$");
  return iguales(await huellaLenta(texto, sal, Number(vueltas)), huella);
}
