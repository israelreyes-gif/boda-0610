// Cola de subida: una foto cada vez. Sigue aunque se cambie de pantalla.
import { comprimir } from "./comprimir.js";
import { subirFoto } from "../api/fotos.js";

const pendientes = [];
const estado = { activa: false, total: 0, subidas: 0, fallidas: [], motivo: "", videos: 0 };
let oyente = () => {};

export function escuchar(funcion) {
  oyente = funcion;
  oyente(estado);
}

function anotarFallo(archivo, motivo) {
  estado.fallidas.push(archivo);
  estado.motivo = motivo;
}

async function procesar() {
  estado.activa = true;
  while (pendientes.length) {
    oyente(estado);
    const archivo = pendientes.shift();
    try {
      await subirFoto(await comprimir(archivo));
      estado.subidas++;
    } catch (e) {
      anotarFallo(archivo, e.message);
      // Álbum o Drive llenos: no tiene sentido seguir.
      if (e.status === 507) pendientes.splice(0).forEach((a) => anotarFallo(a, e.message));
    }
  }
  estado.activa = false;
  oyente(estado);
}

export function anadir(archivos) {
  if (!archivos.length) return;
  if (!estado.activa) Object.assign(estado, { total: 0, subidas: 0, fallidas: [], motivo: "", videos: 0 });
  // Los vídeos no se admiten: se apartan sin intentar subirlos.
  const fotos = archivos.filter((a) => !a.type.startsWith("video/"));
  estado.videos += archivos.length - fotos.length;
  estado.total += fotos.length;
  pendientes.push(...fotos);
  if (!estado.activa) procesar();
}

export const reintentar = () => anadir(estado.fallidas.slice());

// Avisa antes de cerrar la página con fotos a medias.
window.addEventListener("beforeunload", (e) => estado.activa && e.preventDefault());
