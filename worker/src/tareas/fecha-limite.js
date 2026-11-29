// Resta meses y días a la fecha de la boda (AAAA-MM-DD).
export function fechaLimite(boda, meses, dias) {
  const [año, mes, dia] = boda.split("-").map(Number);
  const ultimo = new Date(Date.UTC(año, mes - meses, 0)).getUTCDate(); // 31 de marzo - 1 mes = fin de febrero
  const fecha = new Date(Date.UTC(año, mes - 1 - meses, Math.min(dia, ultimo) - dias));
  return fecha.toISOString().slice(0, 10);
}
