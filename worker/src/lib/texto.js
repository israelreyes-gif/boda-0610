// Limpieza y comparación de textos.
export function limpiar(valor, maximo = 200) {
  if (typeof valor !== "string") return "";
  return valor.replace(/\s+/g, " ").trim().slice(0, maximo);
}

// "  José  PÉREZ " y "jose perez" dan la misma clave.
export function claveNombre(nombre) {
  return limpiar(nombre).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function esFecha(valor) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
  const fecha = new Date(`${valor}T00:00:00Z`);
  return !Number.isNaN(fecha.getTime()) && fecha.toISOString().startsWith(valor);
}
