// src/app/company-register/constants/sections.constants.ts
import { Building, MapPin, FileText, CheckCircle } from "lucide-react";

export const COMPANY_SECTIONS = [
  {
    id: "1",
    title: "Información General",
    description: "Datos básicos de tu empresa",
    icon: Building,
    fields: [
      "NIT",
      "Tipo de empresa",
      "Fecha constitución",
      "Correo",
      "Teléfono",
      "Representante legal",
    ],
  },
  {
    id: "2",
    title: "Ubicación y Ámbito",
    description: "Ubicación y rangos de contratación",
    icon: MapPin,
    fields: ["Departamento", "Municipio", "Cuantía mínima", "Cuantía máxima"],
  },
  {
    id: "3",
    title: "Documentos Legales",
    description: "Documentos requeridos",
    icon: FileText,
    fields: ["RUT", "Cámara de comercio", "Cédula representante"],
  },
  {
    id: "4",
    title: "Sectores Económicos",
    description: "Actividades de tu empresa",
    icon: CheckCircle,
    fields: ["Sectores CIIU"],
  },
] as const;
