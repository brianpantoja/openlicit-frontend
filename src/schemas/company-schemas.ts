import { z } from "zod";

// ==================== SCHEMAS DE VALIDACIÓN ACTUALIZADOS ====================

// Schema para Información General (expandido)
export const companyInfoSchema = z.object({
  companyName: z
    .string()
    .min(1, "El nombre de la empresa es requerido")
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre es demasiado largo"),

  nit: z
    .string()
    .min(7, "El NIT debe tener al menos 7 dígitos")
    .max(9, "El NIT debe tener máximo 9 dígitos")
    .regex(/^\d+$/, "El NIT solo debe contener números"),

  companyType: z.string().min(1, "Selecciona el tipo de empresa"),

  constitutionDate: z
    .string()
    .min(1, "Ingresa una fecha de constitución")
    .refine(
      (date) => {
        if (!date) return false;
        const selectedDate = new Date(date);
        const today = new Date();
        return selectedDate <= today;
      },
      {
        message: "La fecha no puede ser futura",
      }
    ),

  companyEmail: z
    .string()
    .min(1, "El correo empresarial es requerido")
    .email("Correo electrónico inválido"),

  phone: z
    .string()
    .min(7, "El teléfono debe tener al menos 7 dígitos")
    .max(10, "El teléfono debe tener máximo 10 dígitos")
    .regex(/^\d+$/, "El teléfono solo debe contener números"),

  legalManager: z
    .string()
    .min(1, "El representante legal es requerido")
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre es demasiado largo"),

  department: z.string().min(1, "Selecciona un departamento"),

  municipality: z.string().min(1, "Selecciona un municipio"),

  sector: z
    .string()
    .min(1, "El sector económico es requerido")
    .min(2, "El sector debe tener al menos 2 caracteres")
    .max(100, "El sector es demasiado largo")
    ,
  yearsOfExperience: z.number().optional(),
  unspscCodes: z.array(z.string()).optional(),
  contractSpecializations: z.array(z.string()).optional(),
  operatingRegions: z.array(z.string()).optional(),
  financialCapacity: z.number().optional(),
  employeeCount: z.number().optional(),
  annualRevenue: z.number().optional(),
  previousContractsCount: z.number().optional(),
  maxContractValue: z.number().optional(),
});

// Schema para Documentos (3 categorías)
export const companyDocumentsSchema = z.object({
  // Documentos Legales
  legalDocument1: z.instanceof(File).optional(),
  legalDocument2: z.instanceof(File).optional(),
  legalDocument3: z.instanceof(File).optional(),

  // Documentos Financieros
  financialDocument1: z.instanceof(File).optional(),
  financialDocument2: z.instanceof(File).optional(),
  financialDocument3: z.instanceof(File).optional(),

  // Documentos Técnicos
  technicalDocument1: z.instanceof(File).optional(),
  technicalDocument2: z.instanceof(File).optional(),
  technicalDocument3: z.instanceof(File).optional(),
});

// Schema para documentos cuando ya están subidos (URLs)
export const companyDocumentsUrlSchema = z.object({
  // Documentos Legales
  legalDocument1Url: z.string().optional(),
  legalDocument2Url: z.string().optional(),
  legalDocument3Url: z.string().optional(),

  // Documentos Financieros
  financialDocument1Url: z.string().optional(),
  financialDocument2Url: z.string().optional(),
  financialDocument3Url: z.string().optional(),

  // Documentos Técnicos
  technicalDocument1Url: z.string().optional(),
  technicalDocument2Url: z.string().optional(),
  technicalDocument3Url: z.string().optional(),
});

// ==================== TIPOS ====================

export type CompanyInfoFormData = z.infer<typeof companyInfoSchema>;
export type CompanyDocumentsFormData = z.infer<typeof companyDocumentsSchema>;
export type CompanyDocumentsUrlFormData = z.infer<
  typeof companyDocumentsUrlSchema
>;
