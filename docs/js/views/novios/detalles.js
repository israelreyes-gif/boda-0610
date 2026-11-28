// Apartado para editar nombres, fecha y lugar.
import { elemento } from "../../ui/dom.js";
import { campo } from "../../ui/campo.js";
import { formulario } from "../../ui/formulario.js";
import { avisar } from "../../ui/aviso.js";
import { verDetalles, guardarDetalles } from "../../api/detalles.js";

export async function apartadoDetalles() {
  const d = await verDetalles();
  const texto = (etiqueta, name, extra = {}) => campo(etiqueta, { name, value: d[name], maxlength: 120, ...extra });
  const guardar = async (datos) => {
    await guardarDetalles(datos);
    avisar("Guardado");
  };
  return [
    elemento("h2", {}, "Lo que ven los invitados"),
    formulario(
      "Guardar",
      guardar,
      texto("Primer nombre", "nombre1"),
      texto("Segundo nombre", "nombre2"),
      texto("Fecha", "fecha", { type: "date", required: true }),
      texto("Hora", "hora", { placeholder: "Por ejemplo, 18:00" }),
      texto("Lugar", "lugar"),
      texto("Enlace del mapa", "mapa", { type: "url", maxlength: 500, placeholder: "https://" }),
    ),
  ];
}
