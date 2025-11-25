import { z } from "zod";

// ==================== SCHEMAS DE VALIDACIÓN ACTUALIZADOS ====================

const documentsChecklistSchema = z.object({
  // Documentos Jurídicos
  certificado_existencia: z.boolean().optional(),
  rut: z.boolean().optional(),
  camara_comercio: z.boolean().optional(),
  cedula: z.boolean().optional(),
  antecedentes_judiciales: z.boolean().optional(),
  antecedentes_disciplinarios: z.boolean().optional(),
  delitos_sexuales: z.boolean().optional(),
  paz_salvo_seguridad: z.boolean().optional(),
  
  // Documentos Financieros
  estados_financieros: z.boolean().optional(),
  certificacion_bancaria: z.boolean().optional(),
  declaracion_renta: z.boolean().optional(),
  certificado_reteica: z.boolean().optional(),
  estados_financieros_personales: z.boolean().optional(),
  
  // Documentos Técnicos
  hojas_vida: z.boolean().optional(),
  certificados_experiencia: z.boolean().optional(),
  referencias_comerciales: z.boolean().optional(),
  certificados_calidad: z.boolean().optional(),
  portafolio: z.boolean().optional(),
});

// Schema para Información General 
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
    .max(100, "El sector es demasiado largo"),

  proponentType: z.enum(['natural', 'juridica']).optional(),
  documentsChecklist: documentsChecklistSchema.optional(),

  yearsOfExperience: z.number().optional(),
  unspscCodes: z.string().optional(),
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
export type CompanyDocumentsUrlFormData = z.infer<typeof companyDocumentsUrlSchema>;
export type CompanyDocumentsChecklist = z.infer<typeof documentsChecklistSchema>;
