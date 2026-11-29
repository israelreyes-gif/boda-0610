// Fotos en grande mientras está abierto el visor. Recuerda solo las últimas.
import { descargarFoto } from "../api/fotos.js";

const RECORDADAS = 5;

export function fotosGrandes() {
  const guardadas = new Map(); // id → promesa con su dirección
  const olvidar = (id) => {
    guardadas.get(id)?.then(URL.revokeObjectURL, () => {});
    guardadas.delete(id);
  };
  return {
    pedir(id) {
      let promesa = guardadas.get(id);
      if (promesa) guardadas.delete(id); // se vuelve a poner como la más reciente
      else {
        promesa = descargarFoto(id).then((foto) => URL.createObjectURL(foto));
        promesa.catch(() => guardadas.delete(id));
      }
      guardadas.set(id, promesa);
      if (guardadas.size > RECORDADAS) olvidar(guardadas.keys().next().value);
      return promesa;
    },
    soltar: () => [...guardadas.keys()].forEach(olvidar),
  };
}
