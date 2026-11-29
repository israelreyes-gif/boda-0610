// Formulario para pedir una canción.
import { elemento } from "../../ui/dom.js";
import { campo } from "../../ui/campo.js";
import { formulario } from "../../ui/formulario.js";
import { notificar } from "../../ui/mensajes/nota.js";
import { pedirCancion } from "../../api/canciones.js";
import { leer, guardar } from "../../store.js";

const LISTA = "#/canciones";

export function pedirUna() {
  const enviar = async (datos) => {
    const { repetida } = await pedirCancion(datos);
    guardar("quien", datos.quien.trim()); // para no volver a escribirlo
    notificar(repetida ? "Ya estaba pedida: le has dado tu corazón" : "¡Apuntada!");
    location.replace(LISTA); // "atrás" no vuelve al formulario ya enviado
  };
  return [
    elemento("h1", {}, "Pedir canción"),
    formulario(
      "Pedir canción",
      enviar,
      campo("Canción", { name: "titulo", required: true, maxlength: 80, placeholder: "¿Qué quieres bailar?" }),
      campo("Artista (opcional)", { name: "artista", maxlength: 80 }),
      campo("Tu nombre (opcional)", { name: "quien", maxlength: 40, value: leer("quien"), autocomplete: "name" }),
    ),
    elemento("a", { class: "boton secundario", href: LISTA }, "Volver a las canciones"),
  ];
}
