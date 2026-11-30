// El disco de la fila: al tocarlo se abre la canción en YouTube o Spotify.
import { elemento } from "../../ui/dom.js";
import { disco } from "../../ui/disco.js";
import { sitio } from "../../lib/enlaces.js";

export function discoEscuchar({ id, titulo, enlace }) {
  if (!enlace) return disco(id); // pedida antes de que hubiera enlaces
  return elemento(
    "a",
    { class: "tocar", href: enlace, target: "_blank", rel: "noopener noreferrer", "aria-label": `Escuchar «${titulo}» en ${sitio(enlace)}` },
    disco(id, { tocar: true }),
  );
}
