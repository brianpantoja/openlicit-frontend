// src/shared/utils/company-status.utils.ts

import { Company } from "@/core/types/company";

export type SectionStatus = "Pendiente" | "Completado";

export const getCompanySectionStatus = (company: Company | null, sectionId: string): SectionStatus => {
  if (!company) return "Pendiente";

  switch (sectionId) {
    case "1":
      return validateGeneralInfo(company);
    case "2":
      return validateLocation(company);
    case "3":
      return validateDocuments(company);
    case "4":
      return validateSectors(company);
    default:
      return "Pendiente";
  }
};

export const calculateCompanyProgress = (company: Company | null): number => {
  if (!company) return 0;

  let completedSections = 0;

  if (validateGeneralInfo(company) === "Completado") completedSections++;
  if (validateLocation(company) === "Completado") completedSections++;
  if (validateDocuments(company) === "Completado") completedSections++;
  if (validateSectors(company) === "Completado") completedSections++;

  return (completedSections / 4) * 100;
};

// Funciones de validación individuales
const validateGeneralInfo = (company: Company): SectionStatus => {
  return company.nit &&
    company.companyType &&
    company.constitutionDate &&
    company.companyEmail &&
    company.phone &&
    company.legalManager
    ? "Completado"
    : "Pendiente";
};

const validateLocation = (company: Company): SectionStatus => {
  return company.location &&
    company.location.department &&
    company.location.municipality &&
    company.location.minAmount &&
    company.location.maxAmount
    ? "Completado"
    : "Pendiente";
};

const validateDocuments = (company: Company): SectionStatus => {
  return company.documents &&
    (company.documents.rutUrl ||
      company.documents.chamberCommerceUrl ||
      company.documents.legalManagerUrl)
    ? "Completado"
    : "Pendiente";
};

const validateSectors = (company: Company): SectionStatus => {
  return company.sectors && company.sectors.length > 0
    ? "Completado"
    : "Pendiente";
};

// Utilidades adicionales que podrían ser útiles
export const isCompanyFullyRegistered = (company: Company | null): boolean => {
  if (!company) return false;
  
  return (
    validateGeneralInfo(company) === "Completado" &&
    validateLocation(company) === "Completado" &&
    validateDocuments(company) === "Completado" &&
    validateSectors(company) === "Completado"
  );
};

export const getPendingSections = (company: Company | null): string[] => {
  if (!company) return ["1", "2", "3", "4"];

  const pending: string[] = [];
  
  if (validateGeneralInfo(company) === "Pendiente") pending.push("1");
  if (validateLocation(company) === "Pendiente") pending.push("2");
  if (validateDocuments(company) === "Pendiente") pending.push("3");
  if (validateSectors(company) === "Pendiente") pending.push("4");

  return pending;
};
