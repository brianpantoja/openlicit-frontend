import * as z from "zod";

// Paso 1
export const step1Schema = z.object({
  nit: z.string().min(3, "El NIT es obligatorio"),
  name: z.string().min(2, "El nombre comercial es obligatorio"),
  razonSocial: z.string().min(2, "La razón social es obligatoria"),
  department: z.string().min(2, "Selecciona un departamento"),
  municipality: z.string().min(2, "Selecciona un municipio"),
  city: z.string().min(2, "Selecciona una ciudad"),
  digitoVerificacion: z.string().optional(), // <-- agregado
});

// Paso 2
export const step2Schema = z.object({
  tipoEmpresa: z.string().min(2, "Selecciona un tipo de empresa"),
  sector: z.string().min(2, "El sector es obligatorio"),
  fechaConstitucion: z
    .coerce
    .date()
    .refine((val) => val instanceof Date && !isNaN(val.getTime()), {
      message: "Selecciona una fecha válida",
    }),
});

// Paso 3
export const step3Schema = z.object({
  minContractValue: z.coerce
    .number()
    .min(1, "El valor mínimo es obligatorio"),
  maxContractValue: z.coerce
    .number()
    .min(1, "El valor máximo es obligatorio"),
});

// Array de schemas por pasos para usar en el useForm del formulario
export const stepSchemas = [step1Schema, step2Schema, step3Schema];

// Schema total (para validación completa)
export const companySchema = step1Schema.merge(step2Schema).merge(step3Schema);

// Tipo de datos del formulario
export type CompanyFormData = z.infer<typeof companySchema>;
