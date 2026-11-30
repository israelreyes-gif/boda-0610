// Copia pequeña de la foto de cada reto, guardada en el móvil: así se ve
// aunque los invitados no puedan ver el álbum.
import { leer, guardar } from "../../store.js";
import { leerImagen } from "../../fotos/leer.js";
import { reducir } from "../../fotos/reducir.js";

const LADO = 360;
const clave = (reto) => `reto-${reto}`;

const aTexto = (blob) =>
  new Promise((listo, fallo) => {
    const lector = new FileReader();
    lector.onload = () => listo(lector.result);
    lector.onerror = fallo;
    lector.readAsDataURL(blob);
  });

export async function guardarMuestra(reto, foto, mini) {
  const imagen = await leerImagen(mini);
  const copia = await reducir(imagen, [0, 0, imagen.naturalWidth, imagen.naturalHeight], LADO, LADO, 0.7);
  guardar(clave(reto), JSON.stringify({ foto, img: await aTexto(copia) }));
}

export function leerMuestra(reto, foto) {
  try {
    const guardada = JSON.parse(leer(clave(reto)));
    return guardada?.foto === foto ? guardada.img : "";
  } catch {
    return "";
  }
}
