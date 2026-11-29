// Punto de entrada del Worker: CORS, base de datos, acceso y enrutado.
import { preflight, conCors } from "./http/cors.js";
import { error } from "./http/response.js";
import { HttpError } from "./http/errors.js";
import { asegurarEsquema } from "./db/schema.js";
import { identificar } from "./auth/access.js";
import { enrutar, rutaAbierta } from "./router.js";

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return preflight();
    try {
      await asegurarEsquema(env.DB);
      const abierta = await rutaAbierta(request, env);
      if (abierta) return conCors(abierta);
      const rol = await identificar(request, env);
      return conCors(await enrutar(request, env, rol));
    } catch (e) {
      if (e instanceof HttpError) return conCors(error(e.message, e.status));
      console.error(e);
      return conCors(error("Error interno", 500));
    }
  },
};
