// Apartado de fotos: conexión con Drive, quién las ve y espacio usado.
import { verAjustesAlbum } from "../../api/album.js";
import { conexion } from "./conexion.js";
import { visibilidad } from "./visibilidad.js";
import { espacio } from "./espacio.js";

export async function apartadoFotos({ repintar }) {
  const ajustes = await verAjustesAlbum();
  return [conexion(ajustes), visibilidad(ajustes, repintar), espacio(ajustes)];
}
