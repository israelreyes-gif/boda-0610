// Texto centrado en el lienzo. "trozos" permite mezclar colores y grosores.
const letra = ({ peso = 600, familia = "Cormorant Garamond" }, tamano) => `${peso} ${tamano}px "${familia}", serif`;

export function escribir(ctx, trozos, { x, y, tamano, maximo, separacion = 0 }) {
  // Letra a letra solo cuando se pide separación (Safari no la admite en el lienzo).
  const partes = separacion ? trozos.flatMap((t) => [...t.texto].map((texto) => ({ ...t, texto }))) : trozos;
  const medir = (t) =>
    partes.reduce((suma, p) => {
      ctx.font = letra(p, t);
      return suma + ctx.measureText(p.texto).width + separacion;
    }, -separacion);
  let cuerpo = tamano;
  while (cuerpo > 8 && medir(cuerpo) > maximo) cuerpo -= 1; // nombres largos: letra menor
  let desde = x - medir(cuerpo) / 2;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  for (const parte of partes) {
    ctx.font = letra(parte, cuerpo);
    ctx.fillStyle = parte.color;
    ctx.fillText(parte.texto, desde, y);
    desde += ctx.measureText(parte.texto).width + separacion;
  }
}
