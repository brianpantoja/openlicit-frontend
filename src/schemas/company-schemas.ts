import { z } from 'zod';

// ==================== SCHEMAS DE VALIDACIÓN ====================

// Schema para Información General
export const companyInfoSchema = z.object({
  nit: z.string()
    .min(7, "El NIT debe tener al menos 7 dígitos")
    .max(9, "El NIT debe tener máximo 9 dígitos")
    .regex(/^\d+$/, "El NIT solo debe contener números"),
  
  companyType: z.string()
    .min(1, "Selecciona el tipo de empresa"),
  
  constitutionDate: z.string()
    .min(1, "Ingresa una fecha de constitución")
    .refine((date) => {
      if (!date) return false;
      const selectedDate = new Date(date);
      const today = new Date();
      return selectedDate <= today;
    }, {
      message: "La fecha no puede ser futura"
    }),
  
  companyEmail: z.string()
    .min(1, "El correo empresarial es requerido")
    .email("Correo electrónico inválido"),
  
  phone: z.string()
    .min(7, "El teléfono debe tener al menos 7 dígitos")
    .max(10, "El teléfono debe tener máximo 10 dígitos")
    .regex(/^\d+$/, "El teléfono solo debe contener números"),
  
  legalManager: z.string()
    .min(1, "El representante legal es requerido")
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre es demasiado largo")
});

// Schema para Ubicación
export const companyLocationSchema = z.object({
  department: z.string()
    .min(1, "Selecciona un departamento"),
  
  municipality: z.string()
    .min(1, "Selecciona un municipio"),
  
  minAmount: z.number()
    .min(0, "La cuantía mínima debe ser un número positivo")
    .refine((val) => val >= 0, {
      message: "La cuantía mínima no puede ser negativa"
    }),
  
  maxAmount: z.number()
    .min(0, "La cuantía máxima debe ser un número positivo")
    .refine((val) => val >= 0, {
      message: "La cuantía máxima no puede ser negativa"
    })
}).refine((data) => {
  // Validación cruzada: maxAmount debe ser mayor o igual a minAmount
  if (data.minAmount && data.maxAmount) {
    return data.maxAmount >= data.minAmount;
  }
  return true;
}, {
  message: "La cuantía máxima debe ser mayor o igual a la mínima",
  path: ["maxAmount"]
});

// Schema para Sectores Económicos
export const companySectorsSchema = z.object({
  sectors: z.array(z.object({
    sector: z.string()
      .min(1, "El sector es requerido")
      .min(2, "El sector debe tener al menos 2 caracteres")
  })).min(1, "Selecciona al menos un sector económico")
});

// Schema para Documentos (validación de archivos)
export const companyDocumentsSchema = z.object({
  rutFile: z.instanceof(File)
    .refine((file) => file.size > 0, {
      message: "Debe adjuntar el RUT"
    })
    .refine((file) => {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      return validTypes.includes(file.type);
    }, {
      message: "Formato no válido. Use PDF, JPG o PNG"
    })
    .refine((file) => file.size <= 5 * 1024 * 1024, {
      message: "El archivo no puede ser mayor a 5MB"
    }),
  
  chamberCommerceFile: z.instanceof(File)
    .refine((file) => file.size > 0, {
      message: "Debe adjuntar la Cámara de Comercio"
    })
    .refine((file) => {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      return validTypes.includes(file.type);
    }, {
      message: "Formato no válido. Use PDF, JPG o PNG"
    })
    .refine((file) => file.size <= 5 * 1024 * 1024, {
      message: "El archivo no puede ser mayor a 5MB"
    }),
  
  managerIdFile: z.instanceof(File)
    .refine((file) => file.size > 0, {
      message: "Debe adjuntar la cédula del representante"
    })
    .refine((file) => {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      return validTypes.includes(file.type);
    }, {
      message: "Formato no válido. Use PDF, JPG o PNG"
    })
    .refine((file) => file.size <= 5 * 1024 * 1024, {
      message: "El archivo no puede ser mayor a 5MB"
    })
});

// Schema para documentos cuando ya están subidos (URLs)
export const companyDocumentsUrlSchema = z.object({
  rutUrl: z.string().optional(),
  chamberCommerceUrl: z.string().optional(),
  legalManagerUrl: z.string().optional()
});

// ==================== TIPOS ====================

export type CompanyInfoFormData = z.infer<typeof companyInfoSchema>;
export type CompanyLocationFormData = z.infer<typeof companyLocationSchema>;
export type CompanySectorsFormData = z.infer<typeof companySectorsSchema>;
export type CompanyDocumentsFormData = z.infer<typeof companyDocumentsSchema>;
export type CompanyDocumentsUrlFormData = z.infer<typeof companyDocumentsUrlSchema>;

// ==================== UTILIDADES ====================

// Función para validar números de currency (desde string)
export const validateCurrency = (value: string) => {
  const numeric = parseInt(value.replace(/\D/g, ""));
  return !isNaN(numeric) ? numeric : 0;
};

// Función para validar fechas
export const validateDate = (dateString: string) => {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
};