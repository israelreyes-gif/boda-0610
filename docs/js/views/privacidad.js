// Página de privacidad, con la fecha de cierre si ya se ha entrado con el código.
import { elemento } from "../ui/dom.js";
import { cabecera } from "../ui/cabecera.js";
import { leer } from "../store.js";
import { verDetalles } from "../api/detalles.js";
import { fechaDia } from "../lib/fechas.js";
import { APARTADOS } from "./privacidad/texto.js";

async function fechaDeCierre() {
  if (!leer("codigo") && !leer("pin")) return "";
  try {
    return (await verDetalles()).cierre || "";
  } catch {
    return "";
  }
}

export async function vistaPrivacidad() {
  const cierre = await fechaDeCierre();
  return [
    cabecera(elemento("h1", {}, "Privacidad")),
    cierre && elemento("p", { class: "tarjeta centro" }, `La app se cierra a los invitados el ${fechaDia(cierre)}.`),
    ...APARTADOS.flatMap(([titulo, lineas]) => [
      elemento("h2", {}, titulo),
      elemento("ul", { class: "privacidad" }, lineas.map((l) => elemento("li", {}, l))),
    ]),
    elemento("a", { class: "boton secundario", href: "#/inicio" }, "Volver"),
  ].filter(Boolean);
}
