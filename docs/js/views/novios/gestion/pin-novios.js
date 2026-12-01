// Cambiar el PIN de los novios.
import { elemento } from "../../../ui/dom.js";
import { campo } from "../../../ui/campo.js";
import { formulario } from "../../../ui/formulario.js";
import { preguntar } from "../../../ui/mensajes/advertencia.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { cambiarPin } from "../../../api/claves.js";
import { guardar } from "../../../store.js";
import { asegurarDispositivo } from "../../../lib/dispositivo.js";

export function pinNovios(repintar) {
  const cambiar = async ({ pin, repetido }) => {
    const nuevo = pin.trim();
    if (nuevo !== repetido.trim()) throw new Error("Los dos PIN no coinciden.");
    const si = await preguntar(
      "¿Cambiar el PIN?",
      "Solo se podrá entrar con el nuevo. Los demás móviles saldrán de la zona de novios. Apuntadlo bien.",
      "Cambiar",
    );
    if (!si) return;
    await cambiarPin(nuevo);
    guardar("pin", nuevo); // este móvil sigue dentro
    await asegurarDispositivo(true);
    notificar("PIN cambiado");
    repintar();
  };
  const entrada = (etiqueta, name) =>
    campo(etiqueta, { name, type: "password", required: true, minlength: 6, maxlength: 40, autocomplete: "new-password" });
  return [
    elemento("h2", {}, "PIN de los novios"),
    formulario("Cambiar PIN", cambiar, entrada("PIN nuevo", "pin"), entrada("Repite el PIN nuevo", "repetido")),
  ];
}
