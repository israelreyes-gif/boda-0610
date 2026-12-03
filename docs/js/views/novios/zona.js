// Zona de novios: pide el PIN y muestra el apartado elegido.
import { elemento } from "../../ui/dom.js";
import { cabecera } from "../../ui/cabecera.js";
import { leer } from "../../store.js";
import { asegurarDispositivo } from "../../lib/dispositivo.js";
import { entradaPin } from "./pin.js";
import { avisarFinDeBoda } from "./aviso-fin.js";
import { pestanas } from "./pestanas.js";
import { apartadoInvitados } from "./invitados.js";
import { apartadoTareas } from "./tareas.js";
import { apartadoDetalles } from "./detalles.js";
import { apartadoFotos } from "./fotos.js";
import { apartadoGestion } from "./gestion.js";
import { fichaInvitado } from "./ficha.js";
import { fichaMesa } from "./mesas/ficha.js";
import { nuevaMesa } from "./mesas/nueva.js";
import { fichaMomento } from "./horario/ficha.js";
import { nuevoMomento } from "./horario/nuevo.js";
import { fichaReto } from "./retos/ficha.js";
import { nuevoReto } from "./retos/nuevo.js";
import { ayudaNovios } from "./ayuda.js";
import { fichaTarea } from "./ficha-tarea.js";
import { nuevaTarea } from "./nueva-tarea.js";

const APARTADOS = {
  invitados: apartadoInvitados,
  tareas: apartadoTareas,
  fotos: apartadoFotos,
  detalles: apartadoDetalles,
  gestion: apartadoGestion,
};

export async function vistaNovios({ apartado, detalle, repintar }) {
  if (!leer("pin")) return entradaPin(repintar);
  asegurarDispositivo(); // los móviles que ya estaban dentro lo piden aquí
  const actual = APARTADOS[apartado] ? apartado : "invitados";
  avisarFinDeBoda(actual);
  if (actual === "invitados" && /^\d+$/.test(detalle)) return fichaInvitado({ detalle, repintar });
  if (actual === "invitados" && detalle === "mesa-nueva") return nuevaMesa();
  if (actual === "invitados" && /^mesa-\d+$/.test(detalle)) return fichaMesa({ detalle, repintar });
  if (actual === "detalles" && detalle === "momento-nuevo") return nuevoMomento();
  if (actual === "detalles" && /^momento-\d+$/.test(detalle)) return fichaMomento({ detalle });
  if (actual === "detalles" && detalle === "reto-nuevo") return nuevoReto();
  if (actual === "detalles" && /^reto-\d+$/.test(detalle)) return fichaReto({ detalle });
  if (actual === "tareas" && detalle === "nueva") return nuevaTarea();
  if (actual === "tareas" && /^\d+$/.test(detalle)) return fichaTarea({ detalle, repintar });
  if (apartado === "ayuda") return ayudaNovios({ detalle });
  const contenido = await APARTADOS[actual]({ detalle, repintar });
  // Las subpestañas, si las hay, suben a la cabecera fija.
  const sub = contenido[0]?.classList?.contains("sub") ? [contenido.shift()] : [];
  return [cabecera(elemento("h1", {}, "Nuestra boda"), pestanas(actual), ...sub), ...contenido];
}
