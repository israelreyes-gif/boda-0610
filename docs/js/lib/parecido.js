// ¿Dos nombres parecen de la misma persona? Solo sirve para sugerir.
export function sencillo(texto) {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

export function seParecen(a, b) {
  const [corto, largo] = [a, b].map((n) => sencillo(n).split(/\s+/)).sort((x, y) => x.length - y.length);
  // Todas las palabras del nombre corto están en el largo, o empiezan igual.
  return corto.every((p) => largo.includes(p)) || (corto[0].length > 2 && corto[0] === largo[0]);
}
