// La hoja A4 (a 300 puntos por pulgada) con cuatro carteles y las líneas de corte.
import { dibujarCartel, MEDIDA } from "./dibujar.js";

const ANCHO = 2480;
const ALTO = 3508;

export function lienzo(ancho, alto) {
  const c = document.createElement("canvas");
  c.width = ancho;
  c.height = alto;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, ancho, alto);
  return [c, ctx];
}

export function unCartel(datos, ancho = MEDIDA.ancho * 2) {
  const [c, ctx] = lienzo(ancho, Math.round((ancho * MEDIDA.alto) / MEDIDA.ancho));
  dibujarCartel(ctx, { ancho }, datos);
  return c;
}

export function hoja(datos) {
  const [c, ctx] = lienzo(ANCHO, ALTO);
  const medio = { x: ANCHO / 2, y: ALTO / 2 };
  // Algo menores que su cuarto, para que la impresora no recorte los bordes.
  const ancho = Math.round(medio.x * 0.92);
  const dx = (medio.x - ancho) / 2;
  const dy = (medio.y - (ancho * MEDIDA.alto) / MEDIDA.ancho) / 2;
  for (const x of [0, medio.x]) {
    for (const y of [0, medio.y]) dibujarCartel(ctx, { x: x + dx, y: y + dy, ancho }, datos);
  }
  ctx.strokeStyle = "#b8beb3";
  ctx.lineWidth = 2;
  ctx.setLineDash([18, 14]);
  ctx.beginPath();
  ctx.moveTo(medio.x, 0);
  ctx.lineTo(medio.x, ALTO);
  ctx.moveTo(0, medio.y);
  ctx.lineTo(ANCHO, medio.y);
  ctx.stroke();
  return c;
}
