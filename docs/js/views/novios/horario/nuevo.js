// Añadir un momento al horario.
import { elemento } from "../../../ui/dom.js";
import { formulario } from "../../../ui/formulario.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { crearMomento } from "../../../api/horario.js";
import { camposMomento } from "./campos.js";

const HORARIO = "#/novios/detalles/horario";

export function nuevoMomento() {
  const crear = async (datos) => {
    await crearMomento(datos);
    notificar("Añadido al horario");
    location.replace(HORARIO); // "atrás" no vuelve al formulario ya enviado
  };
  return [
    elemento("h1", {}, "Nuevo momento"),
    formulario("Añadir momento", crear, ...camposMomento()),
    elemento("a", { class: "boton secundario", href: HORARIO }, "Volver al horario"),
  ];
}
