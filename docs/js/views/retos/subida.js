// Sube la foto de un reto. Sigue aunque se cambie de pantalla.
import { comprimir } from "../../fotos/comprimir.js";
import { subirFoto } from "../../api/fotos.js";
import { idMovil } from "../../lib/movil.js";
import { guardarMuestra } from "./muestra.js";

const enMarcha = new Set();
export const subiendo = (reto) => enMarcha.has(reto);

export async function subirDeReto(reto, archivo) {
  enMarcha.add(reto);
  try {
    if (archivo.type.startsWith("video/")) throw new Error("Los vídeos no se pueden subir");
    const { foto, mini } = await comprimir(archivo);
    const { id } = await subirFoto({ foto, mini, reto, movil: idMovil() });
    // Si falla la copia, la foto ya está en el álbum.
    await guardarMuestra(reto, id, mini).catch(() => {});
  } finally {
    enMarcha.delete(reto);
  }
}

// Avisa antes de cerrar la página con una foto a medias.
window.addEventListener("beforeunload", (e) => enMarcha.size && e.preventDefault());
