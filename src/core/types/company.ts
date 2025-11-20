// src/core/types/company.ts
export interface Company {
  id: string;
  companyName?: string;
  nit?: string;
  companyType?: string;
  constitutionDate?: string;
  companyEmail?: string;
  phone?: string;
  legalManager?: string;
  department?: string;
  municipality?: string;
  status?: 'Pendiente' | 'En progreso' | 'Completado';
  
  yearsOfExperience?: number;
  sector?: string;
  documents?: CompanyDocuments;
  

  unspscCodes?: string[]; // Códigos UNSPSC específicos
  contractSpecializations?: string[]; // Tipos de contrato especializados
  operatingRegions?: string[]; // Regiones donde opera
  financialCapacity?: number; // Capacidad económica máxima
  employeeCount?: number; // Número de empleados
  annualRevenue?: number; // Ingresos anuales
  previousContractsCount?: number; // Número de contratos anteriores
  maxContractValue?: number; // Valor máximo de contrato
}

export interface CompanyDocuments {
  // Documentos Legales
  legalDocument1Url?: string;
  legalDocument2Url?: string;
  legalDocument3Url?: string;
  
  // Documentos Financieros
  financialDocument1Url?: string;
  financialDocument2Url?: string;
  financialDocument3Url?: string;
  
  // Documentos Técnicos
  technicalDocument1Url?: string;
  technicalDocument2Url?: string;
  technicalDocument3Url?: string;
  
  // Otros Documentos Relevantes
  experienceCertificatesUrl?: string;
  financialStatementsUrl?: string;
  taxCertificatesUrl?: string;
}