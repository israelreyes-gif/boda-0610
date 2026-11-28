// Álbum: llega en la fase 2.
import { elemento } from "../ui/dom.js";

export function vistaAlbum() {
  return [
    elemento("h1", {}, "Nuestro álbum"),
    elemento("p", { class: "tarjeta suave" }, "Muy pronto podrás subir aquí tus fotos y vídeos."),
  ];
}
