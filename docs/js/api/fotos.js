// Fotos del álbum.
import { pedir, llamar } from "./cliente.js";

export const listarFotos = (antes) => pedir(antes ? `/fotos?antes=${antes}` : "/fotos");
export const borrarFoto = (id) => pedir(`/fotos/${id}`, { metodo: "DELETE" });
export const descargarFoto = async (id) => (await llamar(`/fotos/${id}`)).blob();
export const descargarMiniatura = async (id) => (await llamar(`/fotos/${id}/mini`)).blob();

// "reto" y "movil" solo van cuando la foto es de un reto.
export function subirFoto({ foto, mini, reto, movil }) {
  const formulario = new FormData();
  formulario.append("foto", foto, "foto.jpg");
  formulario.append("mini", mini, "mini.jpg");
  if (reto) {
    formulario.append("reto", reto);
    formulario.append("movil", movil);
  }
  return pedir("/fotos", { metodo: "POST", formulario });
}
