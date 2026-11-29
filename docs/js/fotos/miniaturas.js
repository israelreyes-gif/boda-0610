// Descarga las miniaturas de pocas en pocas y las recuerda mientras la app está abierta.
import { descargarMiniatura } from "../api/fotos.js";

const A_LA_VEZ = 4;
const guardadas = new Map();
const espera = [];
let libres = A_LA_VEZ;

async function turno(tarea) {
  if (libres === 0) await new Promise((seguir) => espera.push(seguir));
  else libres--;
  try {
    return await tarea();
  } finally {
    const siguiente = espera.shift();
    siguiente ? siguiente() : libres++;
  }
}

export function direccionMiniatura(id) {
  if (!guardadas.has(id)) {
    const promesa = turno(async () => URL.createObjectURL(await descargarMiniatura(id)));
    promesa.catch(() => guardadas.delete(id));
    guardadas.set(id, promesa);
  }
  return guardadas.get(id);
}
