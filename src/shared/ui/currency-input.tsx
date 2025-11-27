'use client';

import React from 'react';
import { Input } from '@/shared/ui/input';

interface CurrencyInputProps {
  value?: number;
  onValueChange?: (value: number | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
}

export function CurrencyInputCOP({
  value,
  onValueChange,
  placeholder = "0",
  disabled = false,
  className = "",
  id
}: CurrencyInputProps) {
  
  const formatCurrency = (value: number): string => {
    if (!value && value !== 0) return '';
    return new Intl.NumberFormat('es-CO', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const parseCurrency = (value: string): number => {
    const cleanValue = value.replace(/\./g, '');
    return cleanValue ? parseFloat(cleanValue) : 0;
  };


  const [displayValue, setDisplayValue] = React.useState(
    value ? formatCurrency(value) : ''
  );

  // Cuando el usuario escribe
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    
    // Permitir solo números y puntos 
    const numericValue = inputValue.replace(/[^\d.]/g, '');
    
    // Convertir a número
    const parsedValue = parseCurrency(numericValue);
    

    setDisplayValue(formatCurrency(parsedValue));
    
    // Enviar el número real al formulario
    onValueChange?.(parsedValue || undefined);
  };

 
  React.useEffect(() => {
    if (value !== undefined) {
      setDisplayValue(formatCurrency(value));
    }
  }, [value]);

  return (
    <Input
      id={id}
      value={displayValue}
      onChange={handleChange}
      placeholder={placeholder}
      disabled={disabled}
      className={className}
    />
  );
}
