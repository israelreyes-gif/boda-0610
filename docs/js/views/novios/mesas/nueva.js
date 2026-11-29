// Crear una mesa. Después se abre para sentar a la gente.
import { elemento } from "../../../ui/dom.js";
import { formulario } from "../../../ui/formulario.js";
import { crearMesa } from "../../../api/mesas.js";
import { camposMesa } from "./campos.js";

export function nuevaMesa() {
  const crear = async (datos) => {
    const { id } = await crearMesa(datos);
    location.replace(`#/novios/invitados/mesa-${id}`); // "atrás" vuelve al plano
  };
  return [
    elemento("h1", {}, "Nueva mesa"),
    formulario("Crear mesa", crear, camposMesa({}, "Nombre (opcional)")),
    elemento("a", { class: "boton secundario", href: "#/novios/invitados/mesas" }, "Volver al plano"),
  ];
}
