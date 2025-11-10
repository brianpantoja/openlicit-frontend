// src/shared/utils/company-status.utils.ts

import { Company } from "@/core/types/company";

export type SectionStatus = "Pendiente" | "Completado";

export const getCompanySectionStatus = (company: Company | null, sectionId: string): SectionStatus => {
  if (!company) return "Pendiente";

  switch (sectionId) {
    case "1":
      return validateGeneralInfo(company);
    case "2":
      return validateDocuments(company);
    default:
      return "Pendiente";
  }
};

export const calculateCompanyProgress = (company: Company | null): number => {
  if (!company) return 0;

  let completedSections = 0;

  if (validateGeneralInfo(company) === "Completado") completedSections++;
  if (validateDocuments(company) === "Completado") completedSections++;

  return (completedSections / 2) * 100;
};

// Funciones de validación individuales - ACTUALIZADAS
const validateGeneralInfo = (company: Company): SectionStatus => {
  return company.companyName &&
    company.nit &&
    company.companyType &&
    company.constitutionDate &&
    company.companyEmail &&
    company.phone &&
    company.legalManager &&
    company.department &&
    company.municipality &&
    company.sectors &&
    company.sectors.length > 0 &&
    company.sectors[0].sector
    ? "Completado"
    : "Pendiente";
};

const validateDocuments = (company: Company): SectionStatus => {
  // Validar que al menos un documento de cada categoría esté presente
  const hasLegalDocuments = company.documents && (
    company.documents.legalDocument1Url ||
    company.documents.legalDocument2Url || 
    company.documents.legalDocument3Url
  );
  
  const hasFinancialDocuments = company.documents && (
    company.documents.financialDocument1Url ||
    company.documents.financialDocument2Url ||
    company.documents.financialDocument3Url
  );
  
  const hasTechnicalDocuments = company.documents && (
    company.documents.technicalDocument1Url ||
    company.documents.technicalDocument2Url ||
    company.documents.technicalDocument3Url
  );

  // Considerar completado si hay al menos un documento en cada categoría
  return hasLegalDocuments && hasFinancialDocuments && hasTechnicalDocuments
    ? "Completado"
    : "Pendiente";
};

// Utilidades adicionales - ACTUALIZADAS
export const isCompanyFullyRegistered = (company: Company | null): boolean => {
  if (!company) return false;
  
  return (
    validateGeneralInfo(company) === "Completado" &&
    validateDocuments(company) === "Completado"
  );
};

export const getPendingSections = (company: Company | null): string[] => {
  if (!company) return ["1", "2"];

  const pending: string[] = [];
  
  if (validateGeneralInfo(company) === "Pendiente") pending.push("1");
  if (validateDocuments(company) === "Pendiente") pending.push("2");

  return pending;
};

// Nueva función para obtener detalles específicos de qué campos faltan
export const getMissingFields = (company: Company | null): { section: string; fields: string[] }[] => {
  if (!company) return [
    { section: "Información General", fields: ["Todos los campos"] },
    { section: "Documentos", fields: ["Todos los documentos"] }
  ];

  const missing: { section: string; fields: string[] }[] = [];

  // Verificar campos de información general
  const generalInfoFields: string[] = [];
  if (!company.companyName) generalInfoFields.push("Nombre de la empresa");
  if (!company.nit) generalInfoFields.push("NIT");
  if (!company.companyType) generalInfoFields.push("Tipo de empresa");
  if (!company.constitutionDate) generalInfoFields.push("Fecha de constitución");
  if (!company.companyEmail) generalInfoFields.push("Correo empresarial");
  if (!company.phone) generalInfoFields.push("Teléfono");
  if (!company.legalManager) generalInfoFields.push("Representante legal");
  if (!company.department) generalInfoFields.push("Departamento");
  if (!company.municipality) generalInfoFields.push("Municipio");
  if (!company.sectors || company.sectors.length === 0 || !company.sectors[0].sector) {
    generalInfoFields.push("Sector económico");
  }

  if (generalInfoFields.length > 0) {
    missing.push({ section: "Información General", fields: generalInfoFields });
  }

  // Verificar documentos
  const documentFields: string[] = [];
  const hasLegalDocs = company.documents && (
    company.documents.legalDocument1Url ||
    company.documents.legalDocument2Url ||
    company.documents.legalDocument3Url
  );
  const hasFinancialDocs = company.documents && (
    company.documents.financialDocument1Url ||
    company.documents.financialDocument2Url ||
    company.documents.financialDocument3Url
  );
  const hasTechnicalDocs = company.documents && (
    company.documents.technicalDocument1Url ||
    company.documents.technicalDocument2Url ||
    company.documents.technicalDocument3Url
  );

  if (!hasLegalDocs) documentFields.push("Documentos legales");
  if (!hasFinancialDocs) documentFields.push("Documentos financieros");
  if (!hasTechnicalDocs) documentFields.push("Documentos técnicos");

  if (documentFields.length > 0) {
    missing.push({ section: "Documentos", fields: documentFields });
  }

  return missing;
};
