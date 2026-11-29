// Dibuja la imagen más pequeña y la convierte a JPEG.
// recorte: parte de la imagen original [x, y, ancho, alto].
export function reducir(imagen, recorte, ancho, alto, calidad) {
  const lienzo = document.createElement("canvas");
  lienzo.width = ancho;
  lienzo.height = alto;
  const pincel = lienzo.getContext("2d");
  pincel.fillStyle = "#fff"; // las imágenes transparentes quedan sobre blanco
  pincel.fillRect(0, 0, ancho, alto);
  pincel.imageSmoothingQuality = "high";
  pincel.drawImage(imagen, ...recorte, 0, 0, ancho, alto);
  return new Promise((listo, fallo) => {
    const alTerminar = (blob) => {
      lienzo.width = lienzo.height = 0; // libera memoria
      blob ? listo(blob) : fallo(new Error("No se pudo comprimir la foto"));
    };
    lienzo.toBlob(alTerminar, "image/jpeg", calidad);
  });
}
