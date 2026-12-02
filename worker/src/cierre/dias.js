// Suma días a una fecha AAAA-MM-DD.
export function sumarDias(iso, dias) {
  const dia = new Date(`${iso}T00:00:00Z`);
  dia.setUTCDate(dia.getUTCDate() + dias);
  return dia.toISOString().slice(0, 10);
}
