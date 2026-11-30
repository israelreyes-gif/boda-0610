// Convierte un lienzo en un fichero PNG.
export function aFichero(lienzo, nombre) {
  return new Promise((bien, mal) => {
    lienzo.toBlob((blob) => {
      if (blob) bien(new File([blob], nombre, { type: "image/png" }));
      else mal(new Error("Este móvil no ha podido preparar la hoja"));
    }, "image/png");
  });
}
