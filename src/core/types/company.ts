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
  documents?: CompanyDocuments;
  sectors?: CompanySector[];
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
}

export interface CompanySector {
  sector: string;
  subsector?: string;
  actividad?: string;
}
 