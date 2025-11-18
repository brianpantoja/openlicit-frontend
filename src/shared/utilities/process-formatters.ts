// src/shared/utilities/process-formatters.ts
export const formatCurrency = (amount?: number): string => {
  if (!amount) return "N/A";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateString?: string | Date): string => {
  if (!dateString) return "N/A";
  
  const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
  
  if (isNaN(date.getTime())) return "Fecha inválida";
  
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

export const formatCurrencyInput = (value: string): string => {
  const numericValue = value.replace(/[^\d,]/g, '');
  
  if (!numericValue) return '';
  
  const numberValue = parseFloat(numericValue.replace(',', '.'));
  
  if (isNaN(numberValue)) return value;
  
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
