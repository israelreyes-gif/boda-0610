// Pasada la boda, avisa a los novios (una vez cada vez que abren la app).
import { advertir } from "../../ui/mensajes/advertencia.js";
import { verCierre } from "../../api/cierre.js";
import { fechaDia } from "../../lib/fechas.js";
import { esperarApertura } from "../../lib/esperar-apertura.js";

let avisado = false;

export async function avisarFinDeBoda(apartado) {
  if (avisado || apartado === "gestion") return;
  try {
    const { pasada, cerrada, fecha, borrado } = await verCierre();
    if (!pasada || borrado) return;
    avisado = true;
    await esperarApertura(); // no se pone encima de la animación del principio
    const cuando = cerrada
      ? "Descargad la copia de lo que os escribieron y despedid la app como se merece."
      : `Cuando la app se cierre a los invitados, el ${fechaDia(fecha)}, podréis descargar la copia de lo que os escribieron.`;
    const texto = `Gracias a este día, ahora tenéis un montón de recuerdos. ${cuando}`;
    if (await advertir("Lo mejor ya es vuestro", texto, "Ir a Gestión", "Más tarde")) location.hash = "#/novios/gestion";
  } catch {
    // sin conexión: se avisará la próxima vez
  }
}
