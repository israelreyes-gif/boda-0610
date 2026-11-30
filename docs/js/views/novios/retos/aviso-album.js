// Sin el álbum conectado no se pueden subir fotos.
import { elemento } from "../../../ui/dom.js";

export const avisoAlbum = () =>
  elemento(
    "a",
    { class: "tarjeta suave centro", href: "#/novios/fotos" },
    "Para que se puedan subir fotos, conectad antes el álbum ›",
  );
