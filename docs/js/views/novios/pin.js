// Pide el PIN.
import { elemento } from "../../ui/dom.js";
import { campo } from "../../ui/campo.js";
import { formulario } from "../../ui/formulario.js";
import { probarPin } from "../../api/sesion.js";
import { guardar } from "../../store.js";

export function entradaPin(repintar) {
  const alEnviar = async ({ pin }) => {
    await probarPin(pin.trim());
    guardar("pin", pin.trim());
    repintar();
  };
  return [
    elemento("h1", {}, "Zona de novios"),
    elemento("p", { class: "suave" }, "Privada: aquí se organiza la boda."),
    formulario("Abrir", alEnviar, campo("PIN", { name: "pin", type: "password", required: true, autocomplete: "current-password" })),
  ];
}
