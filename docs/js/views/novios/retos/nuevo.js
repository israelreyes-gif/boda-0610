// Añadir un reto.
import { elemento } from "../../../ui/dom.js";
import { formulario } from "../../../ui/formulario.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { crearReto } from "../../../api/retos.js";
import { camposReto } from "./campos.js";

const RETOS = "#/novios/detalles/retos";

export function nuevoReto() {
  const crear = async (datos) => {
    await crearReto(datos);
    notificar("Reto añadido");
    location.replace(RETOS); // "atrás" no vuelve al formulario ya enviado
  };
  return [
    elemento("h1", {}, "Nuevo reto"),
    formulario("Añadir reto", crear, ...camposReto()),
    elemento("a", { class: "boton secundario", href: RETOS }, "Volver a los retos"),
  ];
}
