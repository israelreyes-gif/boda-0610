// Pasada la boda, avisa a los novios (una vez cada vez que abren la app) hasta que
// han copiado y borrado los datos y cambiado el código de invitados.
import { advertir } from "../../ui/mensajes/advertencia.js";
import { verCierre } from "../../api/cierre.js";
import { fechaDia } from "../../lib/fechas.js";
import { esperarApertura } from "../../lib/esperar-apertura.js";

let avisado = false;

function mensaje({ cerrada, fecha, borrado }) {
  if (borrado) return ["Casi está todo", "Último paso: cambiad el código de invitados para dejar la app cerrada del todo."];
  const recuerdos = "Gracias a este día, ahora tenéis un montón de recuerdos.";
  const texto = cerrada
    ? `${recuerdos} Descargad la copia de lo que os escribieron, borrad los datos de los invitados y, para despedir la app como se merece, cambiad el código de invitados. Lo tenéis todo en Gestión.`
    : `${recuerdos} Cuando la app se cierre a los invitados, el ${fechaDia(fecha)}, podréis descargar la copia de lo que os escribieron.`;
  return ["Lo mejor ya es vuestro", texto];
}

export async function avisarFinDeBoda(apartado) {
  if (avisado || apartado === "gestion") return;
  try {
    const { pasada, cerrada, fecha, borrado, codigoCambiado } = await verCierre();
    if (!pasada || (borrado && codigoCambiado)) return;
    avisado = true;
    await esperarApertura(); // no se pone encima de la animación del principio
    const [titulo, texto] = mensaje({ cerrada, fecha, borrado });
    if (await advertir(titulo, texto, "Ir a Gestión", "Más tarde")) location.hash = "#/novios/gestion/boda";
  } catch {
    // sin conexión: se avisará la próxima vez
  }
}
