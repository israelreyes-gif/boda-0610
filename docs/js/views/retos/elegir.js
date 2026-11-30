// Al elegir la foto de un reto: se sube y se pinta el resultado.
import { elemento } from "../../ui/dom.js";
import { notificar } from "../../ui/mensajes/nota.js";
import { mostrarError } from "../../ui/mensajes/error.js";
import { subirDeReto } from "./subida.js";
import { carta } from "./carta.js";

export async function alElegir({ reto, selector, marco, li, repintar }) {
  const archivo = selector.files[0];
  if (!archivo) return;
  selector.disabled = true;
  marco.replaceChildren(elemento("span", { class: "hueco" }, "Subiendo…"));
  let bien = false;
  try {
    await subirDeReto(reto.id, archivo);
    bien = true;
    notificar("¡Reto completado!");
  } catch (e) {
    mostrarError(e.message, "No se ha podido subir");
  }
  // Si falla y la tarjeta sigue a la vista, vuelve a como estaba (sin pedir nada).
  if (!bien && li.isConnected) li.replaceWith(carta(reto, repintar));
  else if (location.hash === "#/retos") repintar();
}
