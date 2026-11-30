// Nombre del sitio de un enlace y direcciones para buscar una canción.
export const sitio = (enlace) => (enlace.includes("spotify") ? "Spotify" : "YouTube");

export const buscarEnYouTube = (texto) =>
  texto ? `https://www.youtube.com/results?search_query=${encodeURIComponent(texto)}` : "https://www.youtube.com/";

export const buscarEnSpotify = (texto) =>
  `https://open.spotify.com/search${texto ? `/${encodeURIComponent(texto)}` : ""}`;
