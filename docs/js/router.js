// Cambia de pantalla según la dirección (#/inicio, #/novios/tareas…).
import { leer } from "./store.js";
import { entrarPorQr } from "./entrada-qr.js";
import { mostrarError } from "./ui/mensajes/error.js";
import { pintarMenu, ocultarMenu, enlacesDelMenu } from "./ui/menu.js";
import { elemento } from "./ui/dom.js";
import { vistaAcceso } from "./views/acceso.js";
import { vistaInicio } from "./views/inicio.js";
import { vistaConfirmar } from "./views/confirmar.js";
import { vistaAlbum } from "./views/album.js";
import { vistaHorario } from "./views/horario.js";
import { vistaCanciones } from "./views/canciones.js";
import { vistaRetos } from "./views/retos.js";
import { vistaCarta } from "./views/carta.js";
import { vistaNovios } from "./views/novios/zona.js";
import { vistaError } from "./views/error.js";
import { vistaPrivacidad } from "./views/privacidad.js";
import { vistaCerrada } from "./views/cerrada.js";
import { vistaAyuda } from "./views/ayuda.js";
import { ayudaDePantalla } from "./ui/ayuda-de-pantalla.js";

const VISTAS = { inicio: vistaInicio, confirmar: vistaConfirmar, horario: vistaHorario, canciones: vistaCanciones, retos: vistaRetos, carta: vistaCarta, album: vistaAlbum, ayuda: vistaAyuda, novios: vistaNovios };
const DENTRO_DE_INICIO = ["confirmar", "horario", "canciones", "retos", "carta", "ayuda"];

let turno = 0;
let pintada; // dirección de la pantalla que se ve

export async function pintar() {
  const miTurno = ++turno;
  const [seccion = "inicio", apartado, detalle] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const destino = document.getElementById("vista");
  const conAcceso = leer("codigo") || leer("pin");

  if (seccion === "privacidad") {
    pintada = undefined;
    const pagina = await vistaPrivacidad();
    if (miTurno !== turno) return;
    // Con acceso, el menú y la ayuda siguen a la vista; sin él (viene del acceso) no hay a dónde ir.
    if (conAcceso) {
      pintarMenu(null);
      enlacesDelMenu(ayudaDePantalla({ nombre: leer("codigo") ? "inicio" : "novios" }));
    } else ocultarMenu();
    destino.replaceChildren(...pagina);
    return;
  }
  if (!conAcceso) {
    pintada = undefined;
    ocultarMenu();
    destino.replaceChildren(...vistaAcceso(pintar));
    return;
  }
  const nombre = VISTAS[seccion] ? seccion : "inicio";
  // En novios, con PIN, el menú ancho enseña las pestañas como submenú ("" si la pantalla no es una de ellas).
  const sub = nombre === "novios" && leer("pin") ? (apartado === "ayuda" ? "" : apartado || "invitados") : null;
  pintarMenu(DENTRO_DE_INICIO.includes(nombre) ? "inicio" : nombre, sub);
  // Al repintar la misma pantalla se deja lo que hay, para no saltar arriba.
  if (pintada !== location.hash) {
    pintada = undefined;
    destino.replaceChildren(elemento("p", { class: "suave centro" }, "Cargando…"));
  }
  let contenido;
  let fallo = false;
  try {
    contenido = await VISTAS[nombre]({ apartado, detalle, repintar: pintar });
  } catch (e) {
    // 410: el código es bueno, pero la app ya se ha cerrado a los invitados.
    if (e.status === 410) ocultarMenu();
    contenido = e.status === 410 ? vistaCerrada() : vistaError(e, pintar);
    fallo = true;
  }
  // Si mientras tanto se ha cambiado de pantalla, no se pisa la nueva.
  if (miTurno !== turno) return;
  enlacesDelMenu(fallo ? null : ayudaDePantalla({ nombre, apartado, detalle }));
  destino.replaceChildren(...contenido);
  pintada = fallo ? undefined : location.hash;
}

// Antes de pintar se mira si la dirección viene del QR de las mesas.
async function abrir() {
  const aviso = await entrarPorQr();
  await pintar();
  if (aviso) mostrarError(aviso, "No se ha podido entrar");
}

export function iniciarRouter() {
  window.addEventListener("hashchange", () => {
    document.getElementById("vista").scrollTop = 0;
    abrir();
  });
  return abrir();
}
