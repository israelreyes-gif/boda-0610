// Ayuda para invitados. Pide los detalles: con la app cerrada eso lleva a la despedida.
import { verDetalles } from "../api/detalles.js";
import { diasHasta } from "../lib/fechas.js";
import { TEMAS_INVITADOS } from "./ayuda/temas-invitados.js";
import { disponibles } from "./ayuda/disponibles.js";
import { paginaAyuda } from "./ayuda/pagina.js";

export async function vistaAyuda({ apartado }) {
  const d = await verDetalles();
  const temas = disponibles(TEMAS_INVITADOS, d, diasHasta(d.fecha) < 0);
  return paginaAyuda({ temas, id: apartado, base: "#/ayuda", volver: { href: "#/inicio", texto: "Volver al inicio" } });
}
