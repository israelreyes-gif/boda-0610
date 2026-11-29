// Zona de novios: pide el PIN y muestra el apartado elegido.
import { elemento } from "../../ui/dom.js";
import { leer, borrar } from "../../store.js";
import { entradaPin } from "./pin.js";
import { pestanas } from "./pestanas.js";
import { apartadoInvitados } from "./invitados.js";
import { apartadoTareas } from "./tareas.js";
import { apartadoDetalles } from "./detalles.js";
import { apartadoFotos } from "./fotos.js";
import { fichaInvitado } from "./ficha.js";

const APARTADOS = {
  invitados: apartadoInvitados,
  tareas: apartadoTareas,
  fotos: apartadoFotos,
  detalles: apartadoDetalles,
};

export async function vistaNovios({ apartado, detalle, repintar }) {
  if (!leer("pin")) return entradaPin(repintar);
  const actual = APARTADOS[apartado] ? apartado : "invitados";
  if (actual === "invitados" && detalle) return fichaInvitado({ detalle, repintar });
  const salir = () => {
    borrar("pin");
    location.hash = "#/inicio";
    repintar();
  };
  return [
    elemento("h1", {}, "Nuestra boda"),
    pestanas(actual),
    ...(await APARTADOS[actual]({ repintar })),
    elemento("button", { class: "secundario empuja", type: "button", onClick: salir }, "Cerrar zona de novios"),
  ];
}
