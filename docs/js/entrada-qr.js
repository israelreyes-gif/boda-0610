// Entrar desde el QR de las mesas, sin escribir el código.
import { codigoDeDireccion } from "./lib/enlace-entrada.js";
import { probarCodigo } from "./api/sesion.js";
import { leer, guardar } from "./store.js";

const CADUCADO = "Este código QR ya no vale. Pide el código a los novios.";

// Devuelve un aviso si no se ha podido entrar.
export async function entrarPorQr() {
  const codigo = codigoDeDireccion(location.hash);
  if (codigo === null) return "";
  // El código se quita de la barra de direcciones y del historial.
  history.replaceState(null, "", `${location.pathname}${location.search}#/inicio`);
  const tenia = Boolean(leer("codigo") || leer("pin"));
  try {
    if (!codigo) return tenia ? "" : CADUCADO;
    await probarCodigo(codigo);
  } catch (e) {
    if (e.status === 401) return tenia ? "" : CADUCADO;
    // Sin cobertura: se guarda solo si no había otro, y se comprueba al reintentar.
    if (tenia) return "";
  }
  guardar("codigo", codigo);
  return "";
}
