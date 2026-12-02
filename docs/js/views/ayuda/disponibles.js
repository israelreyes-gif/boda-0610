// Deja solo los temas que sirven ahora: pasada la boda no queda nada de lo que era "solo antes",
// y lo que los novios no han abierto no se explica.
export const disponibles = (temas, detalles, pasada) =>
  temas.filter((t) => !(pasada && t.antes) && (!t.dato || detalles[t.dato]));
