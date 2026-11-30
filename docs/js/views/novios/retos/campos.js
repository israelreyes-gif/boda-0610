// El campo de un reto, vacío o con lo que ya tiene.
import { campo } from "../../../ui/campo.js";

export const camposReto = ({ texto = "" } = {}) => [
  campo("El reto", { name: "texto", value: texto, required: true, maxlength: 60, placeholder: "El mejor brindis" }),
];
