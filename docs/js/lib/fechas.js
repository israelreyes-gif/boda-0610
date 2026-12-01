// Cuenta atrás y formato de fechas (las fechas llegan como AAAA-MM-DD).
function partes(iso) {
  const [a, m, d] = iso.split("-").map(Number);
  return [a, m - 1, d];
}

export function diasHasta(iso, hoy = new Date()) {
  const destino = Date.UTC(...partes(iso));
  const origen = Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  return Math.round((destino - origen) / 86_400_000);
}

export function fechaLarga(iso) {
  const texto = new Intl.DateTimeFormat("es-ES", { dateStyle: "full", timeZone: "UTC" }).format(
    Date.UTC(...partes(iso)),
  );
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function fechaCorta(iso) {
  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    Date.UTC(...partes(iso)),
  );
}

// "7 de octubre de 2028", sin el día de la semana.
export function fechaDia(iso) {
  return new Intl.DateTimeFormat("es-ES", { dateStyle: "long", timeZone: "UTC" }).format(Date.UTC(...partes(iso)));
}
