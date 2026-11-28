// Primera pantalla: pide el código de invitado.
import { elemento } from "../ui/dom.js";
import { campo } from "../ui/campo.js";
import { formulario } from "../ui/formulario.js";
import { probarCodigo } from "../api/sesion.js";
import { guardar } from "../store.js";

export function vistaAcceso(entrar) {
  const alEnviar = async ({ codigo }) => {
    await probarCodigo(codigo.trim());
    guardar("codigo", codigo.trim());
    entrar();
  };
  return [
    elemento("div", { class: "portada" }, elemento("p", { class: "antetitulo" }, "ESTÁS INVITADO"), elemento("h1", {}, "Nuestra boda")),
    elemento("p", { class: "suave centro" }, "Escribe el código que has recibido."),
    formulario(
      "Entrar",
      alEnviar,
      campo("Código", { name: "codigo", required: true, autocomplete: "off", autocapitalize: "none", spellcheck: "false" }),
    ),
  ];
}
