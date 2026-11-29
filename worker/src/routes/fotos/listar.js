// Lista de fotos, por páginas.
import { json } from "../../http/response.js";
import { estaConectado } from "../../storage/index.js";
import { puedeVer } from "../../fotos/permiso.js";
import { POR_PAGINA } from "../../fotos/limites.js";
import * as tabla from "../../db/fotos.js";

export async function listarFotos({ request, db, rol }) {
  const antes = Number(new URL(request.url).searchParams.get("antes")) || Number.MAX_SAFE_INTEGER;
  const visibles = await puedeVer(db, rol);
  const filas = visibles ? await tabla.pagina(db, antes, POR_PAGINA + 1) : [];
  return json({
    conectado: await estaConectado(db),
    puedeVer: visibles,
    fotos: filas.slice(0, POR_PAGINA),
    hayMas: filas.length > POR_PAGINA,
  });
}
