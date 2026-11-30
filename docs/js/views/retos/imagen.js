// Lo que se ve dentro del marco: la foto hecha o la cámara.
import { elemento } from "../../ui/dom.js";
import { dibujo } from "../../ui/dibujos.js";
import { direccionMiniatura } from "../../fotos/miniaturas.js";
import { leerMuestra } from "./muestra.js";

export function imagenReto({ id, mia }) {
  const camara = elemento("span", { class: "hueco" }, dibujo("camara"));
  if (!mia) return [camara];
  const sello = elemento("span", { class: "sello", "aria-hidden": "true" }, "✓");
  const imagen = elemento("img", { alt: "" });
  const muestra = leerMuestra(id, mia);
  if (muestra) {
    imagen.src = muestra;
    return [imagen, sello];
  }
  // Sin copia en este móvil: se pide la miniatura (si se permite ver el álbum).
  imagen.hidden = true;
  direccionMiniatura(mia).then(
    (direccion) => {
      imagen.src = direccion;
      imagen.hidden = false;
      camara.remove();
    },
    () => {},
  );
  return [camara, imagen, sello];
}
