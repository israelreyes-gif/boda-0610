// Los campos de un momento, vacíos o con lo que ya tiene.
import { campo } from "../../../ui/campo.js";
import { elegirDibujo } from "./elegir-dibujo.js";

export function camposMomento(m = {}) {
  return [
    campo("Hora", { name: "hora", type: "time", value: m.hora || "", required: true }),
    campo("Qué pasa", { name: "titulo", value: m.titulo || "", required: true, maxlength: 60 }),
    campo("Lugar o detalle (opcional)", { name: "lugar", value: m.lugar || "", maxlength: 100 }),
    elegirDibujo(m.dibujo || "corazon"),
  ];
}
