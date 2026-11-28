// Crea elementos sin usar innerHTML (los textos nunca se interpretan como HTML).
export function elemento(etiqueta, atributos = {}, ...hijos) {
  const nodo = document.createElement(etiqueta);
  for (const [nombre, valor] of Object.entries(atributos)) {
    if (valor === false || valor === undefined || valor === null) continue;
    if (nombre.startsWith("on")) nodo.addEventListener(nombre.slice(2).toLowerCase(), valor);
    else if (nombre === "value") nodo.value = valor;
    else nodo.setAttribute(nombre, valor === true ? "" : valor);
  }
  nodo.append(...hijos.flat().filter((h) => h !== null && h !== undefined && h !== false));
  return nodo;
}
