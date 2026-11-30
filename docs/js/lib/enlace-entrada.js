// El enlace del QR: la dirección de la app con el código tras "#entrar=".
// Lo que va tras "#" no se envía a ningún servidor al abrir la página.
const MARCA = "#entrar=";

export const crearEnlace = (codigo) => new URL(".", location.href).href + MARCA + encodeURIComponent(codigo);

// Devuelve el código de una dirección así, "" si viene roto o null si no es de entrada.
export function codigoDeDireccion(hash) {
  if (!hash.startsWith(MARCA)) return null;
  try {
    return decodeURIComponent(hash.slice(MARCA.length)).trim();
  } catch {
    return "";
  }
}
