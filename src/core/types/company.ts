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
  
  // Tipo de proponente
  proponentType?: 'natural' | 'juridica';
  
  yearsOfExperience?: number;
  sector?: string;
  documents?: CompanyDocuments;
  
  //checklist
  documentsChecklist?: CompanyDocumentsChecklist;

  unspscCodes?: string[];
  contractSpecializations?: string[];
  operatingRegions?: string[];
  financialCapacity?: number;
  employeeCount?: number;
  annualRevenue?: number;
  previousContractsCount?: number;
  maxContractValue?: number;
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

//
export interface CompanyDocumentsChecklist {
  // Documentos Jurídicos
  certificado_existencia?: boolean;
  rut?: boolean;
  camara_comercio?: boolean;
  cedula?: boolean;
  antecedentes_judiciales?: boolean;
  antecedentes_disciplinarios?: boolean;
  delitos_sexuales?: boolean;
  paz_salvo_seguridad?: boolean;
  
  // Documentos Financieros
  estados_financieros?: boolean;
  certificacion_bancaria?: boolean;
  declaracion_renta?: boolean;
  certificado_reteica?: boolean;
  estados_financieros_personales?: boolean;
  
  // Documentos Técnicos
  hojas_vida?: boolean;
  certificados_experiencia?: boolean;
  referencias_comerciales?: boolean;
  certificados_calidad?: boolean;
  portafolio?: boolean;
}
