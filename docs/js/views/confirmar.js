// Formulario de confirmación de asistencia.
import { elemento } from "../ui/dom.js";
import { campo } from "../ui/campo.js";
import { formulario } from "../ui/formulario.js";
import { enviarConfirmacion } from "../api/confirmacion.js";
import { selectorAsistencia } from "./confirmar/selector.js";
import { gracias } from "./confirmar/gracias.js";
import { guardar } from "../store.js";
import { advertir } from "../ui/mensajes/advertencia.js";

export function vistaConfirmar({ repintar }) {
  const selector = selectorAsistencia();
  const alEnviar = async ({ nombre, menu, mensaje }) => {
    const asiste = selector.valor();
    if (asiste === null) {
      advertir("Falta un dato", "Indica si vas a asistir.");
      return;
    }
    await enviarConfirmacion({ nombre, asiste, menu, mensaje });
    guardar("confirmado", "1"); // el inicio ya no pide confirmar en este móvil
    document.getElementById("vista").replaceChildren(...gracias(asiste, repintar));
  };
  return [
    elemento("h1", {}, "¿Vienes?"),
    elemento("p", { class: "suave" }, "Una respuesta por persona. Si te equivocas, vuelve a enviarla con el mismo nombre."),
    formulario(
      "Enviar respuesta",
      alEnviar,
      campo("Nombre y apellidos", { name: "nombre", required: true, minlength: 2, maxlength: 80, autocomplete: "name" }),
      selector.nodo,
      campo("Alergias o menú especial", { name: "menu", maxlength: 200 }),
      campo("Mensaje para los novios", { name: "mensaje", maxlength: 500 }, "textarea"),
    ),
  ];
}
