// Dibuja un código QR en un lienzo. Se calcula en el móvil, sin enviarlo a nadie.
import qrcode from "../vendor/qrcode.js";

export function dibujarQr(ctx, texto, { centro, arriba, lado, color }) {
  const q = qrcode(0, "M");
  q.addData(texto);
  q.make();
  const total = q.getModuleCount();
  const celda = Math.floor(lado / total); // en píxeles enteros, sin rendijas
  const x0 = Math.round(centro - (celda * total) / 2);
  const y0 = Math.round(arriba + (lado - celda * total) / 2);
  ctx.fillStyle = color;
  for (let f = 0; f < total; f++) {
    for (let c = 0; c < total; c++) {
      if (q.isDark(f, c)) ctx.fillRect(x0 + c * celda, y0 + f * celda, celda, celda);
    }
  }
}
