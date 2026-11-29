// Crea piezas de dibujo (SVG).
export function pieza(etiqueta, atributos = {}, ...hijos) {
  const nodo = document.createElementNS("http://www.w3.org/2000/svg", etiqueta);
  for (const [nombre, valor] of Object.entries(atributos)) nodo.setAttribute(nombre, valor);
  nodo.append(...hijos);
  return nodo;
}
