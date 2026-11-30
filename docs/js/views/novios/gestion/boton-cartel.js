// Acceso al cartel con QR para las mesas.
import { elemento } from "../../../ui/dom.js";

export const botonCartel = () =>
  elemento("a", { class: "boton secundario", href: "#/novios/gestion/cartel" }, "Cartel para las mesas");
