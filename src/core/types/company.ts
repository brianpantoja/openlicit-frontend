// src/core/types/company.ts
export interface Company {
  id?: number; // 🔹 Agregado para identificar la empresa
  nit?: string;
  status: 'activa' | 'inactiva' | 'suspendida' | 'liquidada' | 'apertura';
  name: string;
  razonSocial: string;
  tipoDocumento: 'NIT' | 'Cédula de Ciudadanía' | 'Cédula de Extranjería' | 'Pasaporte';
  numeroDocumento: string;
  digitoVerificacion?: string | null;
  documentoCompleto?: string;
  city: string;
  municipality: string;
  tipoEmpresa: 'persona natural' | 's.a.s' | 's.a' | 's.r.l';
  sector: string;
  sectorOtro?: string;
  fechaConstitucion: Date;
  minContractValue: number;
  maxContractValue: number;
}
