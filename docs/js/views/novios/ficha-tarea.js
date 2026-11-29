// Ficha de una tarea: cambiarla, anotar, abrir su enlace o borrarla.
import { elemento } from "../../ui/dom.js";
import { campo } from "../../ui/campo.js";
import { formulario } from "../../ui/formulario.js";
import { notificar } from "../../ui/mensajes/nota.js";
import { listarTareas, guardarTarea } from "../../api/tareas.js";
import { enlaceWeb } from "./enlace-web.js";
import { botonBorrarTarea } from "./borrar-tarea.js";

const LISTA = "#/novios/tareas";

export async function fichaTarea({ detalle, repintar }) {
  const { tareas } = await listarTareas();
  const tarea = tareas.find((t) => t.id === Number(detalle));
  if (!tarea) {
    location.replace(LISTA);
    return [];
  }
  const notas = campo("Notas", { name: "notas", maxlength: 2000, rows: 4 }, "textarea");
  notas.querySelector("textarea").value = tarea.notas;
  const guardar = async (datos) => {
    await guardarTarea(tarea.id, datos);
    notificar("Guardado");
    repintar();
  };
  return [
    elemento("h1", {}, "Tarea"),
    formulario(
      "Guardar",
      guardar,
      campo("Tarea", { name: "titulo", value: tarea.titulo, required: true, maxlength: 120 }),
      campo("Fecha límite (opcional)", { name: "fecha", type: "date", value: tarea.fecha }),
      notas,
      campo("Enlace a una web (opcional)", {
        name: "enlace", value: tarea.enlace, maxlength: 500, inputmode: "url",
        autocapitalize: "none", spellcheck: "false", placeholder: "https://",
      }),
    ),
    tarea.enlace && enlaceWeb(tarea.enlace, "boton secundario"),
    elemento("a", { class: "boton secundario", href: LISTA }, "Volver a la lista"),
    botonBorrarTarea(tarea, LISTA),
  ].filter(Boolean);
}
