// Hace un cambio, avisa si falla y vuelve a pintar.
import { avisar } from "../../ui/aviso.js";

export async function accion(cambio, repintar) {
  try {
    await cambio();
  } catch (e) {
    avisar(e.message);
  }
  repintar();
}
