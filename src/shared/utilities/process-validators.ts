// src/app/dashboard/process/utils/process-validators.ts
import { z } from 'zod';

export const searchProcessSchema = z.object({
  searchText: z.string().optional(),
  unspscCode: z.string()
    .regex(/^\d*$/, 'Código UNSPSC debe contener solo números')
    .max(20, 'Código UNSPSC demasiado largo')
    .optional(),
  processTypeId: z.number().optional(),
  statusId: z.number().optional(),
  region: z.string().optional(),
  basePriceMin: z.number()
    .min(0, 'La cuantía mínima debe ser mayor o igual a 0')
    .optional()
    .or(z.literal(0)),
  basePriceMax: z.number()
    .min(0, 'La cuantía máxima debe ser mayor o igual a 0')
    .optional()
    .or(z.literal(0)),
  page: z.number().min(1, 'La página debe ser mayor o igual a 1').default(1),
  limit: z.number().min(1, 'El límite debe ser mayor o igual a 1').default(10),
}).refine((data) => {
  if (data.basePriceMin && data.basePriceMax) {
    return data.basePriceMin <= data.basePriceMax;
  }
  return true;
}, {
  message: 'La cuantía mínima no puede ser mayor que la máxima',
  path: ['basePriceMin'],
});

// Schema para validación en tiempo real (más permisivo)
export const realTimeValidationSchema = z.object({
  unspscCode: z.string()
    .regex(/^\d*$/, 'Solo números permitidos')
    .optional(),
  objetoProceso: z.string()
    .regex(/^[a-zA-Z0-9\s,.-]*$/, 'Solo se permiten letras, números y espacios')
    .optional(),
  cuantiaMin: z.string().optional(),
  cuantiaMax: z.string().optional(),
});

export type SearchProcessInput = z.infer<typeof searchProcessSchema>;
export type RealTimeValidationInput = z.infer<typeof realTimeValidationSchema>;
