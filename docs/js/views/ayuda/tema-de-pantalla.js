// A qué tema de la ayuda lleva el enlace "Ayuda" del pie de cada pantalla.
// Si no hay tema para esa pantalla, lleva al índice (y un tema que no esté disponible también).
const INVITADOS = { confirmar: "confirmar", album: "album", retos: "retos", canciones: "canciones", carta: "carta" };
const DETALLES = { horario: "abrir", canciones: "abrir", retos: "abrir", mensajes: "abrir", cartel: "cartel" };

function temaDeNovios(apartado, detalle) {
  if (apartado === "invitados") return "invitados";
  if (apartado === "gestion") return detalle === "boda" ? "cierre" : "claves";
  if (apartado !== "detalles") return undefined;
  if (!detalle || detalle === "datos") return "datos";
  return DETALLES[detalle] || (/^(momento|reto)-/.test(detalle) ? "abrir" : undefined);
}

export function enlaceAyuda(seccion, apartado, detalle) {
  const novios = seccion === "novios";
  const tema = novios ? temaDeNovios(apartado, detalle) : INVITADOS[seccion];
  const base = novios ? "#/novios/ayuda" : "#/ayuda";
  return tema ? `${base}/${tema}` : base;
}
