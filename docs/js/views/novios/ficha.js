// Ficha de un invitado: anotar, corregir, separar respuestas o quitar.
import { elemento } from "../../ui/dom.js";
import { campo } from "../../ui/campo.js";
import { formulario } from "../../ui/formulario.js";
import { notificar } from "../../ui/mensajes/nota.js";
import { listarInvitados, guardarInvitado } from "../../api/invitados.js";
import { selectorEstado } from "./selector-estado.js";
import { respuestaUnida } from "./respuesta-unida.js";
import { botonQuitar } from "./quitar.js";

const LISTA = "#/novios/invitados";

export async function fichaInvitado({ detalle, repintar }) {
  const { invitados } = await listarInvitados();
  const ficha = invitados.find((i) => i.id === Number(detalle));
  if (!ficha) {
    location.replace(LISTA);
    return [];
  }
  const estado = selectorEstado(ficha.estado);
  const nota = campo("Nota", { name: "mensaje", maxlength: 500 }, "textarea");
  nota.querySelector("textarea").value = ficha.mensaje;
  const guardar = async (datos) => {
    await guardarInvitado(ficha.id, { ...datos, estado: estado.valor() });
    notificar("Guardado");
    repintar();
  };
  return [
    elemento("h1", {}, ficha.nombre),
    formulario(
      "Guardar",
      guardar,
      campo("Nombre y apellidos", { name: "nombre", value: ficha.nombre, required: true, minlength: 2, maxlength: 80 }),
      estado.nodo,
      campo("Alergias o menú especial", { name: "menu", value: ficha.menu, maxlength: 200 }),
      nota,
    ),
    elemento("a", { class: "boton secundario", href: LISTA }, "Volver a la lista"),
    ...ficha.respuestas.map((r) => respuestaUnida(r, repintar)),
    botonQuitar(ficha, LISTA),
  ];
}
