// Copia la lista, con las más queridas primero, para mandársela a quien ponga la música.
import { elemento } from "../../../ui/dom.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { mostrarError } from "../../../ui/mensajes/error.js";

const linea = ({ titulo, artista, votos, enlace }, n) =>
  [`${n + 1}. ${[titulo, artista].filter(Boolean).join(" - ")} (♥ ${votos})`, enlace].filter(Boolean).join(" ");

export function botonCopiar(canciones) {
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(canciones.map(linea).join("\n"));
      notificar("Lista copiada: pégala en un mensaje");
    } catch {
      mostrarError("Este móvil no ha dejado copiar la lista");
    }
  };
  return elemento("button", { class: "secundario", type: "button", onClick: copiar }, "Copiar la lista para el DJ");
}
