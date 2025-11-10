// src/shared/lib/ciiu-tree.ts
export interface TreeNode {
  name: string;
  children?: TreeNode[] | string[];
}

export const ciiuTree: TreeNode[] = [
  {
    name: "Salud",
    children: [
      "Salud - Dispositivos Médicos",
      "Salud - Servicios de Enfermería", 
      "Salud - Servicios Médicos",
      "Salud - Medicamentos e Insumos",
      "Salud - Laboratorio y Diagnóstico"
    ],
  },
  {
    name: "Servicios Profesionales", 
    children: [
      "Servicios Profesionales - Apoyo Administrativo",
      "Servicios Profesionales - Consultoría",
      "Servicios Profesionales - Gestión Técnica",
      "Servicios Profesionales - Asesoría Especializada"
    ],
  },
  {
    name: "Mantenimiento e Infraestructura",
    children: [
      "Mantenimiento - Eléctrico y Locativo", 
      "Mantenimiento - Ferretería y Construcción",
      "Mantenimiento - Servicios Técnicos"
    ],
  },
  {
    name: "Tecnología",
    children: [
      "Tecnología - Equipos y Comunicaciones",
      "Tecnología - Software y Desarrollo", 
      "Tecnología - Servicios TI"
    ],
  },
  {
    name: "Transporte y Logística",
    children: [
      "Transporte - Combustibles",
      "Transporte - Mensajería y Logística",
      "Transporte - Mantenimiento Vehicular"
    ],
  },
  {
    name: "Educación y Cultura", 
    children: [
      "Educación - Materiales Educativos",
      "Educación - Servicios de Capacitación",
      "Cultura - Servicios Artísticos y Deportivos"
    ],
  },
  {
    name: "Seguros",
    children: [
      "Seguros - Pólizas y Fianzas"
    ],
  },
  {
    name: "Otros",
    children: [
      "Otros - Suministros Generales"
    ],
  },
];
