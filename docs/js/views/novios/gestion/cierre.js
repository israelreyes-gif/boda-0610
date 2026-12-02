// Fecha en la que la app se cierra para los invitados.
import { elemento } from "../../../ui/dom.js";
import { campo } from "../../../ui/campo.js";
import { formulario } from "../../../ui/formulario.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { verCierre, cambiarCierre } from "../../../api/cierre.js";
import { fechaDia } from "../../../lib/fechas.js";

export async function cierreApp(repintar) {
  const { fecha, minima, cerrada } = await verCierre();
  const guardar = async (datos) => {
    await cambiarCierre(datos.fecha);
    notificar("Fecha guardada");
    repintar();
  };
  const form = formulario(
    "Guardar fecha",
    guardar,
    campo("Se cierra el día", { type: "date", name: "fecha", value: fecha, min: minima, required: true }),
    elemento("p", { class: "suave" }, "Ese día el código de invitados deja de valer. Vosotros seguís entrando con el PIN."),
  );
  form.noValidate = true; // el aviso lo da la app, con su estilo
  form.classList.add("tarjeta");
  return [
    elemento("h2", {}, "Cierre de la app"),
    elemento(
      "p",
      { class: cerrada ? "tarjeta centro" : "suave centro" },
      cerrada ? `Cerrada para los invitados desde el ${fechaDia(fecha)}.` : `Se cierra para los invitados el ${fechaDia(fecha)}.`,
    ),
    form,
  ];
}
