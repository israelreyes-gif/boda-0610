// Los campos para pedir una canción.
import { campo } from "../../ui/campo.js";

export const campos = ({ titulo = "", artista = "", quien = "", enlace = "" }) => [
  campo("Canción", { name: "titulo", required: true, maxlength: 80, placeholder: "¿Qué quieres bailar?", value: titulo }),
  campo("Artista (opcional)", { name: "artista", maxlength: 80, value: artista }),
  campo("Tu nombre", { name: "quien", required: true, maxlength: 40, autocomplete: "name", value: quien }),
  campo("Enlace de YouTube o Spotify", {
    name: "enlace",
    required: true,
    maxlength: 1000,
    inputmode: "url",
    autocapitalize: "none",
    autocorrect: "off",
    spellcheck: "false",
    placeholder: "Pega aquí el enlace",
    value: enlace,
  }),
];
