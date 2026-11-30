// Letras y dibujo que hacen falta antes de pintar el cartel.
const LETRAS = ['600 52px "Cormorant Garamond"', '500 52px "Cormorant Garamond"', '500 13px "Inter"', '600 15px "Inter"'];

function imagen(src) {
  return new Promise((bien, mal) => {
    const img = new Image();
    img.onload = () => bien(img);
    img.onerror = () => mal(new Error("No se ha podido preparar el cartel. Inténtalo de nuevo."));
    img.src = src;
  });
}

export async function cargarRecursos() {
  const [dibujo] = await Promise.all([imagen("img/novios-quietos.svg"), ...LETRAS.map((l) => document.fonts.load(l))]);
  return { dibujo };
}
