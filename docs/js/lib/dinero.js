// Cantidades en céntimos: para enseñarlas y para escribirlas en un campo.
export function euros(centimos) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    useGrouping: "always",
    minimumFractionDigits: centimos % 100 ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(centimos / 100);
}

export function paraEscribir(centimos) {
  if (!centimos) return "";
  return (centimos / 100).toFixed(centimos % 100 ? 2 : 0).replace(".", ",");
}

// Lo comprometido de una tarea es su coste (o lo pagado, si es más).
export const comprometido = (t) => Math.max(t.coste, t.pagado);
export const pendiente = (t) => comprometido(t) - t.pagado;
