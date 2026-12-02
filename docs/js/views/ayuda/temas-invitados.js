// Ayuda para invitados. Cada paso: [texto, imagen, descripción de la imagen].
// "dato": lo que los novios tienen que haber abierto para que el tema tenga sentido.
// "antes": solo hasta el día de la boda.
export const TEMAS_INVITADOS = [
  {
    id: "confirmar",
    titulo: "Confirmar asistencia",
    dibujo: "corazon",
    antes: true,
    pasos: [
      ["Pulsa **Confirmar asistencia**, al final del inicio.", "confirmar-1", "Pantalla de inicio con el botón Confirmar asistencia marcado."],
      ["Escribe tu nombre y apellidos.", "confirmar-2", "Formulario con los pasos 2, 3, 4 y 5 marcados."],
      ["Elige **Sí, allí estaré** o **No puedo ir**."],
      ["Si tienes alguna alergia o necesitas menú especial, cuéntalo. Es opcional."],
      ["Pulsa **Enviar respuesta**."],
    ],
    nota: "Una respuesta por persona. Si te equivocas, vuelve a enviarla con el mismo nombre.",
  },
  {
    id: "album",
    titulo: "Subir fotos al álbum",
    dibujo: "camara",
    pasos: [
      ["Pulsa **Álbum** en el menú de abajo.", "album-1", "Pantalla del álbum con el menú Álbum y el botón Subir fotos marcados."],
      ["Pulsa **Subir fotos**."],
      ["Elige tus fotos. Puedes marcar varias a la vez."],
      ["Espera a que termine la subida y no cierres la app hasta entonces."],
    ],
    nota: "Solo se pueden subir fotos, no vídeos.",
  },
  {
    id: "retos",
    titulo: "Retos de fotos",
    dibujo: "copas",
    antes: true,
    dato: "retos",
    pasos: [
      ["Pulsa **Retos de fotos** en el inicio.", "retos-1", "Pantalla de inicio con Retos de fotos marcado."],
      ["Toca la polaroid del reto que quieras hacer.", "retos-2", "Lista de retos con una polaroid marcada."],
      ["Se abre la cámara o tus fotos: haz la foto o elige una."],
      ["Cuando termine de subir, la polaroid se llena con tu foto."],
    ],
    nota: "Puedes hacer todos los retos que quieras.",
  },
  {
    id: "canciones",
    titulo: "Pedir una canción",
    dibujo: "musica",
    antes: true,
    dato: "canciones",
    pasos: [
      ["Pulsa **Pide tu canción** en el inicio.", "canciones-1", "Pantalla de inicio con Pide tu canción marcado."],
      ["Pulsa **+ Pedir una canción**.", "canciones-2", "Lista de canciones con el botón de pedir una canción y un corazón marcados."],
      ["Escribe el título de la canción, el artista (opcional) y tu nombre.", "canciones-3", "Formulario con los datos, el enlace y el botón de pedir marcados."],
      ["Pega el enlace de YouTube o Spotify. Si no lo tienes, pulsa **Buscar en YouTube** o **Buscar en Spotify**, copia el enlace y vuelve para pegarlo."],
      ["Pulsa **Pedir canción**."],
      ["En la lista, toca el corazón de las que te gusten. Las más queridas suben."],
    ],
  },
  {
    id: "carta",
    titulo: "Mensaje sorpresa",
    dibujo: "sobre",
    dato: "cartas",
    pasos: [
      ["Pulsa **Mensaje a los novios** en el inicio.", "carta-1", "Pantalla de inicio con Mensaje a los novios marcado."],
      ["Escribe tu mensaje y firma con tu nombre.", "carta-2", "Carta con el mensaje, la firma y el botón de cerrar el sobre marcados."],
      ["Pulsa **Cerrar el sobre** y confirma con **Enviar**."],
    ],
    nota: "Solo puedes enviar un mensaje desde este móvil y después no se puede cambiar. Los novios lo leerán más adelante, en la fecha que han elegido.",
  },
];
