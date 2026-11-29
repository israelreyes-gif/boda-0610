// Tiempo que falta hasta la boda (hora del móvil). Sin hora, cuenta hasta las 00:00.
export function restante(fecha, hora = "", ahora = new Date()) {
  const [a, m, d] = fecha.split("-").map(Number);
  const reloj = /^([01]\d|2[0-3]):[0-5]\d$/.test(hora) ? hora : "00:00";
  const [h, min] = reloj.split(":").map(Number);
  const total = Math.max(0, Math.floor((new Date(a, m - 1, d, h, min) - ahora) / 1000));
  return {
    total,
    dias: Math.floor(total / 86_400),
    horas: Math.floor(total / 3_600) % 24,
    minutos: Math.floor(total / 60) % 60,
    segundos: total % 60,
  };
}
