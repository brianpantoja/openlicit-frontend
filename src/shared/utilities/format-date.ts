import { format } from "date-fns";
import { es } from "date-fns/locale";

export const formatDateFns = (dateString?: string): string => {
  if (!dateString) return "N/A";

  try {
    const [year, month, day] = dateString.split("T")[0].split("-");

    const localDate = new Date(Number(year), Number(month) - 1, Number(day));
    return format(localDate, "d 'de' MMMM 'de' yyyy", { locale: es });
  } catch {
    return "Fecha inválida";
  }
};
