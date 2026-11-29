// Ficha de una tarea: cambiarla, llamar, abrir su enlace o borrarla.
import { elemento } from "../../ui/dom.js";
import { formulario } from "../../ui/formulario.js";
import { notificar } from "../../ui/mensajes/nota.js";
import { listarTareas, guardarTarea } from "../../api/tareas.js";
import { camposTarea } from "./campos-tarea.js";
import { enlaceWeb } from "./enlace-web.js";
import { enlaceLlamar } from "./enlace-llamar.js";
import { botonBorrarTarea } from "./borrar-tarea.js";

const LISTA = "#/novios/tareas";

export async function fichaTarea({ detalle, repintar }) {
  const { tareas } = await listarTareas();
  const tarea = tareas.find((t) => t.id === Number(detalle));
  if (!tarea) {
    location.replace(LISTA);
    return [];
  }
  const guardar = async (datos) => {
    await guardarTarea(tarea.id, datos);
    notificar("Guardado");
    repintar();
  };
  return [
    elemento("h1", {}, "Tarea"),
    formulario("Guardar", guardar, ...camposTarea(tarea)),
    tarea.telefono && enlaceLlamar(tarea.telefono, "boton secundario"),
    tarea.enlace && enlaceWeb(tarea.enlace, "boton secundario"),
    elemento("a", { class: "boton secundario", href: LISTA }, "Volver a la lista"),
    botonBorrarTarea(tarea, LISTA),
  ].filter(Boolean);
}
