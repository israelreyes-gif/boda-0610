// Guarda el código y el PIN en este móvil.
const memoria = new Map();

export function leer(clave) {
  try {
    return localStorage.getItem(`boda.${clave}`) || memoria.get(clave) || "";
  } catch {
    return memoria.get(clave) || "";
  }
}

export function guardar(clave, valor) {
  memoria.set(clave, valor);
  try {
    localStorage.setItem(`boda.${clave}`, valor);
  } catch {
    // se queda solo en memoria
  }
}

export function borrar(clave) {
  memoria.delete(clave);
  try {
    localStorage.removeItem(`boda.${clave}`);
  } catch {
    // nada que borrar
  }
}
