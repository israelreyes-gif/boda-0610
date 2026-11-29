// ¿Está una tarea atrasada o a punto de vencer?
import { diasHasta, fechaCorta } from "./fechas.js";

const AVISO = 30; // días

export function vencimiento({ fecha, hecha }) {
  if (!fecha) return { estado: "", texto: "" };
  const corta = fechaCorta(fecha);
  const dias = diasHasta(fecha);
  if (hecha || dias > AVISO) return { estado: "", texto: corta };
  if (dias < 0) return { estado: "atrasada", texto: `Atrasada · ${corta}` };
  const cuando = dias === 0 ? "Vence hoy" : dias === 1 ? "Vence mañana" : `Vence en ${dias} días`;
  return { estado: "pronto", texto: `${cuando} · ${corta}` };
}
