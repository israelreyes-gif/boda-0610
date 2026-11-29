// Prepara lo que se sube: la foto comprimida y su miniatura cuadrada.
// Al redibujarla se pierden los datos ocultos (lugar, modelo de móvil…).
import { leerImagen } from "./leer.js";
import { reducir } from "./reducir.js";

const LADO = 1800;
const LADO_MINIATURA = 360;
const PESO_IDEAL = 500 * 1024;
const CALIDADES = [0.8, 0.7, 0.6];

export async function comprimir(archivo) {
  const imagen = await leerImagen(archivo);
  const { naturalWidth: ancho, naturalHeight: alto } = imagen;
  const escala = Math.min(1, LADO / Math.max(ancho, alto));
  const medidas = [Math.max(1, Math.round(ancho * escala)), Math.max(1, Math.round(alto * escala))];

  let foto;
  for (const calidad of CALIDADES) {
    foto = await reducir(imagen, [0, 0, ancho, alto], ...medidas, calidad);
    if (foto.size <= PESO_IDEAL) break;
  }

  const lado = Math.min(ancho, alto);
  const centro = [(ancho - lado) / 2, (alto - lado) / 2, lado, lado];
  const mini = await reducir(imagen, centro, LADO_MINIATURA, LADO_MINIATURA, 0.7);
  return { foto, mini };
}
