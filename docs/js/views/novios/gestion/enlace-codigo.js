// El último paso de después de la boda está en la otra parte: un enlace para llegar a él.
import { elemento } from "../../../ui/dom.js";

export const enlaceCodigo = () =>
  elemento("p", { class: "centro" }, elemento("a", { class: "pie-enlace", href: "#/novios/gestion" }, "Cambiar el código de invitados ›"));
