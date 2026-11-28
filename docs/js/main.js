// Arranque de la app.
import { iniciarRouter } from "./router.js";

iniciarRouter();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
