// Álbum: subir fotos y, quien tenga permiso, verlas.
import { elemento } from "../ui/dom.js";
import { leer } from "../store.js";
import { listarFotos } from "../api/fotos.js";
import { subida } from "./album/subida.js";
import { galeria } from "./album/galeria.js";

export async function vistaAlbum({ repintar }) {
  const primera = await listarFotos();
  const titulo = elemento("h1", {}, "Nuestro álbum");
  if (!primera.conectado) {
    const aviso = elemento("p", { class: "tarjeta suave" }, "Muy pronto podrás subir aquí tus fotos.");
    const conectar = leer("pin") && elemento("a", { class: "boton", href: "#/novios/fotos" }, "Preparar el álbum");
    return [titulo, aviso, conectar].filter(Boolean);
  }
  if (!primera.puedeVer) {
    return [titulo, subida(), elemento("p", { class: "suave centro" }, "Las fotos que subas las verán los novios.")];
  }
  return [titulo, subida(repintar), ...galeria(primera)];
}
