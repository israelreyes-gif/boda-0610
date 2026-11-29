// Estado de la conexión con Google Drive.
import { elemento } from "../../ui/dom.js";
import { mostrarError } from "../../ui/mensajes/error.js";
import { conectarDrive } from "../../api/album.js";

export function conexion({ conectado }) {
  const boton = elemento(
    "button",
    { type: "button", class: conectado ? "secundario" : false },
    conectado ? "Volver a conectar" : "Conectar con Google Drive",
  );
  boton.addEventListener("click", async () => {
    boton.disabled = true;
    try {
      location.href = (await conectarDrive()).url;
    } catch (e) {
      mostrarError(e.message);
    }
    boton.disabled = false;
  });
  return elemento(
    "div",
    { class: "tarjeta bloque" },
    elemento("p", { class: "fuerte" }, conectado ? "Google Drive conectado" : "Google Drive sin conectar"),
    elemento(
      "p",
      { class: "suave" },
      conectado ? "Las fotos se guardan en la carpeta «Fotos de la boda»." : "Hasta conectarlo no se pueden subir fotos.",
    ),
    boton,
  );
}
