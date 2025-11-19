import { Company } from "@/core/types/company";

// src/shared/utilities/company-completion.utils.ts
export interface CompanyCompletionInfo {
  isComplete: boolean;
  level: 'completo' | 'parcial' | 'basico';
  percentage: number;
  missingFields: string[];
}

// ✅ CORREGIDO: Tipo específico para company
export interface CompanyData {
  companyName?: string;
  nit?: string;
  companyType?: string;
  constitutionDate?: string;
  companyEmail?: string;
  phone?: string;
  legalManager?: string;
  department?: string;
  municipality?: string;
  sector?: string;
  yearsOfExperience?: number;
  contractSpecializations?: string[];
  operatingRegions?: string[];
  financialCapacity?: number;
  employeeCount?: number;
  unspscCodes?: string[];
  annualRevenue?: number;
  previousContractsCount?: number;
  maxContractValue?: number;
}

export const checkCompanyCompletion = (company: Company | null): CompanyCompletionInfo => {
  if (!company) {
    return { 
      isComplete: false, 
      level: 'basico', 
      percentage: 0, 
      missingFields: [] 
    };
  }

  const requiredFields = [
    { key: "companyName", label: "Nombre de la empresa" },
    { key: "nit", label: "NIT" },
    { key: "companyType", label: "Tipo de empresa" },
    { key: "constitutionDate", label: "Fecha de constitución" },
    { key: "companyEmail", label: "Correo empresarial" },
    { key: "phone", label: "Teléfono" },
    { key: "legalManager", label: "Representante legal" },
    { key: "department", label: "Departamento" },
    { key: "municipality", label: "Municipio" },
    { key: "sector", label: "Sector económico" },
  ];

  const missingFields = requiredFields
    .filter(field => {
      const value = company[field.key as keyof CompanyData];
      return value == null || value === "" || value === undefined;
    })
    .map(field => field.label);

  const basicFields = requiredFields.filter(field => 
    !missingFields.includes(field.label)
  );

  const basicPercentage = (basicFields.length / requiredFields.length) * 100;

  // Campos avanzados para evaluación mejorada
  const advancedFields = [
    { key: "yearsOfExperience", label: "Años de experiencia" },
    { key: "contractSpecializations", label: "Especializaciones" },
    { key: "operatingRegions", label: "Regiones de operación" },
    { key: "financialCapacity", label: "Capacidad financiera" },
    { key: "employeeCount", label: "Número de empleados" },
  ];

  const advancedFieldsFilled = advancedFields.filter(field => {
    const value = company[field.key as keyof CompanyData];
    return value != null && value !== "" && value !== undefined && 
           (Array.isArray(value) ? value.length > 0 : true);
  });

  const advancedPercentage = (advancedFieldsFilled.length / advancedFields.length) * 30;
  const totalPercentage = Math.min(basicPercentage + advancedPercentage, 100);

  let level: 'completo' | 'parcial' | 'basico';
  if (totalPercentage >= 80) level = 'completo';
  else if (totalPercentage >= 50) level = 'parcial';
  else level = 'basico';

  return {
    isComplete: missingFields.length === 0,
    level,
    percentage: Math.round(totalPercentage),
    missingFields
  };
};
