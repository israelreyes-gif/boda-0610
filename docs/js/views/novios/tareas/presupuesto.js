// Presupuesto: resumen, cuánto se quiere gastar y próximos pagos.
import { campo } from "../../../ui/campo.js";
import { formulario } from "../../../ui/formulario.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { guardarPresupuesto } from "../../../api/tareas.js";
import { paraEscribir } from "../../../lib/dinero.js";
import { resumenDinero } from "./resumen-dinero.js";
import { proximosPagos } from "./pagos.js";

export function presupuesto({ tareas, presupuesto: objetivo }, repintar) {
  const guardar = async (datos) => {
    await guardarPresupuesto(datos.objetivo);
    notificar("Guardado");
    repintar();
  };
  return [
    resumenDinero(tareas, objetivo),
    formulario(
      "Guardar presupuesto",
      guardar,
      campo("Queremos gastar (€)", { name: "objetivo", value: paraEscribir(objetivo), inputmode: "decimal", maxlength: 14 }),
    ),
    ...proximosPagos(tareas),
  ];
}
