// Compartir (o imprimir) y descargar la hoja.
import { elemento } from "../../../ui/dom.js";
import { mostrarError } from "../../../ui/mensajes/error.js";

let anterior; // dirección temporal de la última hoja

export function botonesHoja(fichero) {
  if (anterior) URL.revokeObjectURL(anterior);
  anterior = URL.createObjectURL(fichero);
  const compartible = Boolean(navigator.canShare?.({ files: [fichero] }));
  const compartir = async () => {
    try {
      await navigator.share({ files: [fichero] });
    } catch (e) {
      // Cerrar la ventana de compartir no es un fallo.
      if (e.name !== "AbortError") mostrarError("Este móvil no ha podido compartirla. Usa «Descargar la hoja».");
    }
  };
  return [
    compartible && elemento("button", { type: "button", onClick: compartir }, "Compartir o imprimir"),
    elemento(
      "a",
      { class: compartible ? "boton secundario" : "boton", href: anterior, download: fichero.name },
      "Descargar la hoja",
    ),
  ].filter(Boolean);
}
