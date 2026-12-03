// Ayuda para los novios. Cada paso: [texto, imagen, descripción de la imagen].
export const TEMAS_NOVIOS = [
  {
    id: "datos",
    titulo: "Rellenar los datos de la boda",
    dibujo: "anillos",
    pasos: [
      ["Entra en **Detalles**: la primera parte es **Datos**.", "novios-datos", "Detalles con la pestaña Detalles y los campos de datos marcados."],
      ["Escribe los nombres, la fecha, la hora, el lugar y el enlace del mapa."],
      ["Pulsa **Guardar**."],
    ],
    nota: "Es lo que los invitados ven en la pantalla de inicio.",
  },
  {
    id: "abrir",
    titulo: "Abrir cosas a los invitados",
    dibujo: "copas",
    pasos: [
      ["En **Detalles**, elige la parte: **Horario**, **Canciones**, **Retos** o **Mensajes**.", "novios-abrir-1", "Detalles con las partes Horario, Canciones, Retos y Mensajes marcadas."],
      ["Marcad la casilla de arriba: **Abrir a los invitados** (en Horario, **Mostrar a los invitados**).", "novios-abrir-2", "Parte de canciones con la casilla de abrir a los invitados marcada."],
      ["Pulsa **Ver cómo queda** para verlo como lo verán ellos."],
    ],
    nota: "Cada cosa se abre y se cierra por separado. Los retos necesitan que el álbum esté conectado.",
  },
  {
    id: "invitados",
    titulo: "Invitados y mesas",
    dibujo: "cubiertos",
    pasos: [
      ["Entrad en **Invitados**.", "novios-invitados", "Invitados con la pestaña, el formulario de añadir y la parte Mesas marcados."],
      ["En **Lista**, escribid el nombre de cada invitado y pulsad **Añadir invitado**."],
      ["Cuando alguien confirme, lo veréis en **Confirmados**. Si responde con un nombre que no coincide con vuestra lista, aparece en **Por unir** para que lo unáis a su ficha. Cada invitado solo puede tener una respuesta unida: para cambiarla, entrad en su ficha, pulsad **Separar** y luego unid la nueva."],
      ["En **Mesas**, cread las mesas y sentad a cada invitado."],
    ],
  },
  {
    id: "cartel",
    titulo: "Cartel con el código QR",
    dibujo: "tarta",
    pasos: [
      ["En **Detalles**, entra en **Cartel**.", "novios-cartel", "Cartel con los botones de compartir y descargar marcados."],
      ["Pulsa **Compartir o imprimir** o **Descargar la hoja**."],
      ["Imprimid la hoja en A4 y cortadla por las líneas: salen 4 carteles."],
    ],
    nota: "Quien escanee el QR entra sin escribir el código. Si cambiáis el código de invitados, imprimid la hoja de nuevo.",
  },
  {
    id: "cierre",
    titulo: "Cuando acabe la boda",
    dibujo: "tarta",
    pasos: [
      ["Entrad en **Gestión** y pulsad **Después de la boda**.", "novios-cierre-1", "Gestión con la parte Después de la boda y la fecha de cierre marcadas."],
      ["Mirad la fecha de **Cierre de la app**. Podéis cambiarla y pulsar **Guardar fecha**."],
      ["Cuando la app se cierre, pulsad **Descargar copia** y guardad el archivo.", "novios-cierre-2", "Copia, borrado y enlace para cambiar el código marcados."],
      ["Después se activa **Borrar datos de invitados**. Pulsadlo y confirmad."],
      ["Para dejar la app cerrada del todo, pulsad **Cambiar el código de invitados**."],
      ["Escribid un código nuevo y pulsad **Cambiar código**.", "novios-cierre-3", "Accesos con el código nuevo y el botón de cambiarlo marcados."],
    ],
    nota: "Las fotos se quedan. Vosotros seguís entrando con el PIN.",
  },
  {
    id: "claves",
    titulo: "Cambiar el código o el PIN",
    dibujo: "corazon",
    pasos: [
      ["Entrad en **Gestión**: la primera parte es **Accesos**.", "novios-claves-1", "Gestión con la pestaña y el código de invitados marcados."],
      ["Para el código de los invitados, escribid el nuevo en **Código nuevo** y pulsad **Cambiar código**."],
      ["Para vuestro PIN, escribidlo dos veces y pulsad **Cambiar PIN**.", "novios-claves-2", "PIN de los novios con sus dos campos y el botón de cambiarlo marcados."],
    ],
    nota: "Si cambiáis el código, hay que imprimir de nuevo el cartel. Si cambiáis el PIN, los demás móviles saldrán de la zona de novios.",
  },
];
