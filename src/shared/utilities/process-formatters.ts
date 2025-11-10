// src/app/dashboard/process/utils/process-formatters.ts
export const formatCurrency = (amount?: number): string => {
  if (!amount) return "N/A";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (date?: Date): string => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString("es-CO");
};

export const formatCurrencyInput = (value: string): string => {
  // Remover todos los caracteres no numéricos excepto puntos y comas
  const numericValue = value.replace(/[^\d,]/g, '');
  
  if (!numericValue) return '';
  
  // Convertir a número
  const numberValue = parseFloat(numericValue.replace(',', '.'));
  
  if (isNaN(numberValue)) return value;
  
  // Formatear como moneda
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(numberValue);
};

export const parseCurrencyInput = (formattedValue: string): number => {
  if (!formattedValue) return 0;
  const numericValue = formattedValue.replace(/[^\d,]/g, '');
  return parseFloat(numericValue.replace(',', '.')) || 0;
};
