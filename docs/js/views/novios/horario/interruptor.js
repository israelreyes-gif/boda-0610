// Mostrar u ocultar el horario a los invitados.
import { publicarHorario } from "../../../api/horario.js";
import { casillaPublicar } from "../publicar.js";

export const interruptor = (visible, repintar) =>
  casillaPublicar(
    {
      titulo: "Mostrar a los invitados",
      activo: visible,
      siActivo: "Ya pueden verlo desde el inicio",
      siNo: "Ahora solo lo veis vosotros",
      cambiar: publicarHorario,
    },
    repintar,
  );
