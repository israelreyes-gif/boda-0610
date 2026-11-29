// Quita la animación de apertura cuando ha terminado y la app está lista.
import { pintarNombres } from "./carga/nombres.js";

const DURACION = 6000; // lo que dura el dibujo
const TOPE = 15000; // no se espera más, aunque falte algo
const LETRAS = [
  "500 1em 'Cormorant Garamond'",
  "600 1em 'Cormorant Garamond'",
  "400 1em Inter",
  "500 1em Inter",
  "600 1em Inter",
];

const espera = (ms) => new Promise((listo) => setTimeout(listo, ms));

let avisar;
const primeraPantalla = new Promise((listo) => (avisar = listo));
// La llama main.js cuando la primera pantalla ya está pintada.
export const appLista = () => avisar();

// Espera a que el dibujo aparezca y a que dure lo suyo.
async function dibujoTerminado(img) {
  if (!img.complete) {
    await new Promise((listo) => {
      img.addEventListener("load", listo, { once: true });
      img.addEventListener("error", listo, { once: true });
    });
  }
  const inicio = Number(img.dataset.inicio) || performance.now();
  await espera(DURACION - (performance.now() - inicio));
}

async function quitar() {
  const carga = document.getElementById("carga");
  const letras = Promise.all(LETRAS.map((l) => document.fonts.load(l))).catch(() => {});
  pintarNombres(document.getElementById("carga-texto"), letras);
  await Promise.race([
    Promise.all([dibujoTerminado(carga.querySelector("img")), letras, primeraPantalla]),
    espera(TOPE),
  ]);
  carga.classList.add("fuera");
  setTimeout(() => carga.remove(), 500);
}

quitar();
