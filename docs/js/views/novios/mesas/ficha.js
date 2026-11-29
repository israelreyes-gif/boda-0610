// Una mesa: cambiar sus datos, ver quién está y sentar a más gente.
import { elemento } from "../../../ui/dom.js";
import { formulario } from "../../../ui/formulario.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { listarMesas, guardarMesa } from "../../../api/mesas.js";
import { camposMesa } from "./campos.js";
import { dibujoMesa } from "./dibujo.js";
import { ocupantes } from "./ocupantes.js";
import { sentarAqui } from "./sentar-aqui.js";
import { botonBorrarMesa } from "./borrar.js";

const PLANO = "#/novios/invitados/mesas";

export async function fichaMesa({ detalle, repintar }) {
  const { mesas, invitados } = await listarMesas();
  const mesa = mesas.find((m) => `mesa-${m.id}` === detalle);
  if (!mesa) {
    location.replace(PLANO);
    return [];
  }
  const aqui = invitados.filter((i) => i.mesa === mesa.id);
  const guardar = async (datos) => {
    await guardarMesa(mesa.id, datos);
    notificar("Guardado");
    repintar();
  };
  return [
    elemento("h1", { class: "nombre-mesa" }, mesa.nombre),
    elemento("div", { class: "mesa-grande" }, dibujoMesa(aqui.length, mesa.plazas)),
    formulario("Guardar", guardar, camposMesa(mesa)),
    ...ocupantes(mesa, aqui, repintar),
    ...sentarAqui(mesa, mesas, invitados, repintar),
    elemento("a", { class: "boton secundario", href: PLANO }, "Volver al plano"),
    botonBorrarMesa(mesa, PLANO),
  ];
}
