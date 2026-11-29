// Cambia de pantalla según la dirección (#/inicio, #/novios/tareas…).
import { leer } from "./store.js";
import { pintarMenu, ocultarMenu } from "./ui/menu.js";
import { elemento } from "./ui/dom.js";
import { vistaAcceso } from "./views/acceso.js";
import { vistaInicio } from "./views/inicio.js";
import { vistaConfirmar } from "./views/confirmar.js";
import { vistaAlbum } from "./views/album.js";
import { vistaNovios } from "./views/novios/zona.js";
import { vistaError } from "./views/error.js";

const VISTAS = { inicio: vistaInicio, confirmar: vistaConfirmar, album: vistaAlbum, novios: vistaNovios };

let turno = 0;

export async function pintar() {
  const miTurno = ++turno;
  const [seccion = "inicio", apartado, detalle] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const destino = document.getElementById("vista");
  const conAcceso = leer("codigo") || leer("pin");

  if (!conAcceso) {
    ocultarMenu();
    destino.replaceChildren(...vistaAcceso(pintar));
    return;
  }
  const nombre = VISTAS[seccion] ? seccion : "inicio";
  pintarMenu(nombre === "confirmar" ? "inicio" : nombre);
  destino.replaceChildren(elemento("p", { class: "suave centro" }, "Cargando…"));
  let contenido;
  try {
    contenido = await VISTAS[nombre]({ apartado, detalle, repintar: pintar });
  } catch (e) {
    contenido = vistaError(e, pintar);
  }
  // Si mientras tanto se ha cambiado de pantalla, no se pisa la nueva.
  if (miTurno === turno) destino.replaceChildren(...contenido);
}

export function iniciarRouter() {
  window.addEventListener("hashchange", () => {
    document.getElementById("vista").scrollTop = 0;
    pintar();
  });
  return pintar();
}
