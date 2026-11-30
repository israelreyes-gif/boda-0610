// Un cartel de mesa. Las medidas son sobre 420 × 592 y se amplían al ancho pedido.
import { escribir } from "./texto.js";
import { dibujarQr } from "./qr.js";

export const MEDIDA = { ancho: 420, alto: 592 };
const TINTA = "#1f2a20";
const OLIVO = "#47603f";

function titulo({ nombre1, nombre2 }) {
  if (!nombre1 || !nombre2) return [{ texto: "Nuestra boda", color: TINTA }];
  return [
    { texto: `${nombre1} `, color: TINTA },
    { texto: "&", color: "#9a5b2e", peso: 500 },
    { texto: ` ${nombre2}`, color: TINTA },
  ];
}

const fechaConPuntos = (iso) => iso.split("-").reverse().map(Number).join(" · ");

export function dibujarCartel(ctx, { x = 0, y = 0, ancho }, { detalles, enlace, dibujo }) {
  const k = ancho / MEDIDA.ancho;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  ctx.drawImage(dibujo, 65, 10, 290, 290 * (230 / 372));
  const centrado = { x: 210, maximo: 372 };
  escribir(ctx, titulo(detalles), { ...centrado, y: 222, tamano: 52 });
  // La fecha va en Inter: en el lienzo, los números de la otra letra salen desiguales.
  const fecha = { texto: fechaConPuntos(detalles.fecha), color: OLIVO, familia: "Inter" };
  escribir(ctx, [fecha], { ...centrado, y: 263, tamano: 15, separacion: 2 });
  // Recuadro blanco del QR.
  ctx.beginPath();
  ctx.rect(107, 286, 206, 206);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.strokeStyle = "#c9d3bf";
  ctx.lineWidth = 1;
  ctx.stroke();
  escribir(ctx, [{ texto: "Escanéame con la cámara", color: TINTA }], { ...centrado, y: 522, tamano: 28 });
  const pie = { texto: "Sube tus fotos · Pide tu canción · Mira el horario", color: "#5a6659", peso: 500, familia: "Inter" };
  escribir(ctx, [pie], { ...centrado, y: 554, tamano: 13 });
  ctx.restore();
  dibujarQr(ctx, enlace, { centro: x + 210 * k, arriba: y + 298 * k, lado: 182 * k, color: TINTA });
}
