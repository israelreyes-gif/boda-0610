// Arranque de la app.
import { iniciarRouter } from "./router.js";
import { quitarPellizco } from "./gestos/pellizco.js";
import { quitarRebote } from "./gestos/rebote.js";
import { appLista } from "./carga.js";

quitarPellizco();
quitarRebote();
iniciarRouter().finally(appLista);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
