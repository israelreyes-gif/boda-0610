// Ver y cambiar el código que escriben los invitados.
import { elemento } from "../../../ui/dom.js";
import { campo } from "../../../ui/campo.js";
import { formulario } from "../../../ui/formulario.js";
import { preguntar } from "../../../ui/mensajes/advertencia.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { verClaves, cambiarCodigo } from "../../../api/claves.js";

export async function codigoInvitados(repintar) {
  const { codigo: actual } = await verClaves();
  const cambiar = async ({ codigo }) => {
    const si = await preguntar(
      "¿Cambiar el código?",
      "Los invitados tendrán que usar el nuevo y habrá que volver a imprimir el cartel de las mesas.",
      "Cambiar",
    );
    if (!si) return;
    await cambiarCodigo(codigo.trim());
    notificar("Código cambiado");
    repintar();
  };
  return [
    elemento("h2", {}, "Código de invitados"),
    elemento(
      "div",
      { class: "tarjeta fila codigo-actual" },
      elemento("p", { class: "suave crece" }, "Código actual"),
      elemento("p", { class: "fuerte clave" }, actual),
    ),
    formulario(
      "Cambiar código",
      cambiar,
      campo("Código nuevo", {
        name: "codigo", required: true, minlength: 4, maxlength: 40,
        autocomplete: "off", autocapitalize: "none", spellcheck: "false",
      }),
    ),
  ];
}
