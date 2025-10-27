// src/core/types/company.ts
export interface Company {
  id: string;
  nit?: string;
  companyType?: string;
  constitutionDate?: string;
  companyEmail?: string;
  phone?: string;
  legalManager?: string;
  status?: 'Pendiente' | 'En progreso' | 'Completado';
  location?: CompanyLocation;
  documents?: CompanyDocuments;
  sectors?: CompanySector[];
}

export interface CompanyLocation {
  department: string;
  municipality: string;
  minAmount: number;
  maxAmount: number;
}

export interface CompanyDocuments {
  rutUrl?: string;
  chamberCommerceUrl?: string;
  legalManagerUrl?: string;
}

export interface CompanySector {
  sector: string;
  subsector?: string;
  actividad?: string;
}