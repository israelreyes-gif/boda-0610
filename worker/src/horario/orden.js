// Ordena por hora. Lo anterior a las 6:00 es la madrugada y va al final.
const posicion = ({ hora }) => (hora < "06:00" ? "1" : "0") + hora;

export const ordenar = (momentos) =>
  [...momentos].sort((a, b) => posicion(a).localeCompare(posicion(b)) || a.id - b.id);
