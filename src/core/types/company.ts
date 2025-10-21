// src/core/types/company.ts
export interface Company {
  id: string;
  nit?: string;
  tipoEmpresa?: string;
  fechaConstitucion?: string;
  correoEmpresarial?: string;
  telefono?: string;
  representanteLegal?: string;
  status?: 'Pendiente' | 'En progreso' | 'Completado';
  location?: CompanyLocation;
  documents?: CompanyDocuments;
  sectors?: CompanySector[];
}

export interface CompanyLocation {
  departamento: string;
  municipio: string;
  minCuantia: number;
  maxCuantia: number;
}

export interface CompanyDocuments {
  rutUrl?: string;
  camaraComercioUrl?: string;
  cedulaRepresentanteUrl?: string;
}

export interface CompanySector {
  sector: string;
  subsector?: string;
  actividad?: string;
}