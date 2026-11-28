// Mensaje corto en la parte de abajo.
let temporizador;

export function avisar(texto) {
  const caja = document.getElementById("aviso");
  caja.textContent = texto;
  clearTimeout(temporizador);
  temporizador = setTimeout(() => (caja.textContent = ""), 3500);
}
