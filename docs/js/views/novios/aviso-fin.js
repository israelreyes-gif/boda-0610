// Pasada la boda, avisa a los novios (una vez cada vez que abren la app).
import { advertir } from "../../ui/mensajes/advertencia.js";
import { verCierre } from "../../api/cierre.js";
import { esperarApertura } from "../../lib/esperar-apertura.js";

let avisado = false;

export async function avisarFinDeBoda(apartado) {
  if (avisado || apartado === "gestion") return;
  try {
    const { pasada, borrado } = await verCierre();
    if (!pasada || borrado) return;
    avisado = true;
    await esperarApertura(); // no se pone encima de la animación del principio
    const texto = "Descargad una copia de los datos, borradlos y cambiad el código de invitados. Lo tenéis todo en Gestión.";
    if (await advertir("La boda ya pasó", texto, "Ir a Gestión", "Más tarde")) location.hash = "#/novios/gestion";
  } catch {
    // sin conexión: se avisará la próxima vez
  }
}
