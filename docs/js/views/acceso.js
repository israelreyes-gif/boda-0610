// Primera pantalla: pide el código de invitado.
import { elemento } from "../ui/dom.js";
import { campo } from "../ui/campo.js";
import { formulario } from "../ui/formulario.js";
import { probarCodigo } from "../api/sesion.js";
import { guardar } from "../store.js";
import { cabecera } from "./acceso/cabecera.js";

export function vistaAcceso(entrar) {
  const alEnviar = async ({ codigo }) => {
    await probarCodigo(codigo.trim());
    guardar("codigo", codigo.trim());
    entrar();
  };
  return [
    cabecera(),
    elemento("p", { class: "suave centro" }, "Escribe el código que has recibido."),
    formulario(
      "Entrar",
      alEnviar,
      campo("Código", { name: "codigo", required: true, autocomplete: "off", autocapitalize: "none", spellcheck: "false" }),
    ),
    elemento("a", { class: "pie-enlace", href: "#/privacidad" }, "Privacidad"),
  ];
}
