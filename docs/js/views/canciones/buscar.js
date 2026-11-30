// Botones para buscar la canción escrita y copiar su enlace.
import { elemento } from "../../ui/dom.js";
import { buscarEnYouTube, buscarEnSpotify } from "../../lib/enlaces.js";

export function ayudaBuscar() {
  const sitios = [
    ["YouTube", buscarEnYouTube],
    ["Spotify", buscarEnSpotify],
  ].map(([nombre, direccion]) => ({
    direccion,
    enlace: elemento("a", { class: "boton secundario", target: "_blank", rel: "noopener noreferrer" }, `Buscar en ${nombre} ↗`),
  }));
  const actualizar = ({ titulo = "", artista = "" }) => {
    const texto = `${titulo} ${artista}`.trim();
    sitios.forEach(({ enlace, direccion }) => enlace.setAttribute("href", direccion(texto)));
  };
  const nodo = elemento(
    "div",
    { class: "buscar" },
    elemento("p", { class: "suave" }, "¿No lo tienes? Búscala, copia el enlace y pégalo arriba."),
    elemento("div", { class: "acciones" }, sitios.map((s) => s.enlace)),
  );
  return { nodo, actualizar };
}
