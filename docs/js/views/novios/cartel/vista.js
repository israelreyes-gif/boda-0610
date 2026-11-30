// Cartel de mesa: cómo queda y la hoja para imprimir.
import { elemento } from "../../../ui/dom.js";
import { verClaves } from "../../../api/claves.js";
import { verDetalles } from "../../../api/detalles.js";
import { crearEnlace } from "../../../lib/enlace-entrada.js";
import { cargarRecursos } from "../../../cartel/recursos.js";
import { unCartel, hoja } from "../../../cartel/hoja.js";
import { aFichero } from "../../../cartel/fichero.js";
import { botonesHoja } from "./botones.js";

export async function vistaCartel() {
  const [{ codigo }, detalles, recursos] = await Promise.all([verClaves(), verDetalles(), cargarRecursos()]);
  const datos = { detalles, enlace: crearEnlace(codigo), ...recursos };
  // La hoja se prepara ya: compartir solo funciona nada más tocar el botón.
  const fichero = await aFichero(hoja(datos), "carteles-mesas.png");
  const muestra = unCartel(datos);
  muestra.className = "cartel";
  muestra.setAttribute("role", "img");
  muestra.setAttribute("aria-label", "Cartel con los novios, la fecha y el código QR");
  const nota = (texto) => elemento("p", { class: "suave" }, texto);
  return [
    elemento("h1", {}, "Cartel para las mesas"),
    muestra,
    nota("La hoja trae 4 carteles: imprímela en A4 y córtala por las líneas."),
    ...botonesHoja(fichero),
    nota("Quien escanee el QR entra sin escribir el código. Si cambiáis el código, imprimid la hoja de nuevo."),
    nota("Para que ese día se vea todo, abrid antes el horario y las canciones en Detalles."),
    elemento("a", { class: "boton secundario", href: "#/novios/gestion" }, "Volver a gestión"),
  ];
}
