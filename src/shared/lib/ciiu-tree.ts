// src/shared/lib/ciiuTree.ts

export interface TreeNode {
  name: string;
  children?: TreeNode[] | string[];
}

export const ciiuTree: TreeNode[] = [
  {
    name: "Agricultura, ganadería, caza, silvicultura y pesca",
    children: [
      {
        name: "Agricultura y producción de cultivos",
        children: ["Cultivo de café", "Cultivo de flores", "Cultivo de palma de aceite"],
      },
      {
        name: "Ganadería y cría de animales",
        children: ["Cría de bovinos", "Avicultura", "Porcicultura"],
      },
    ],
  },
  {
    name: "Industrias manufactureras",
    children: [
      {
        name: "Fabricación de alimentos y bebidas",
        children: ["Procesamiento de carnes", "Panadería", "Producción de bebidas"],
      },
      {
        name: "Textiles y confecciones",
        children: ["Tejidos", "Confección de prendas", "Calzado"],
      },
    ],
  },
  {
    name: "Construcción",
    children: [
      {
        name: "Obras civiles e infraestructura",
        children: ["Carreteras", "Puentes", "Acueductos"],
      },
      {
        name: "Edificaciones",
        children: ["Vivienda", "Comercial", "Industrial"],
      },
    ],
  },
  {
    name: "Comercio al por mayor y al por menor",
    children: [
      {
        name: "Venta de alimentos y bebidas",
        children: ["Supermercados", "Tiendas de barrio", "Restaurantes"],
      },
      {
        name: "Venta de productos no alimenticios",
        children: ["Electrodomésticos", "Ropa y accesorios", "Ferretería"],
      },
    ],
  },
  {
    name: "Transporte y almacenamiento",
    children: [
      {
        name: "Transporte terrestre",
        children: ["Carga", "Pasajeros urbanos", "Intermunicipal"],
      },
      {
        name: "Transporte aéreo y marítimo",
        children: ["Aerolíneas", "Navieras"],
      },
    ],
  },
  {
    name: "Información y comunicaciones",
    children: [
      {
        name: "Tecnologías de la información",
        children: ["Desarrollo de software", "Servicios en la nube"],
      },
      {
        name: "Telecomunicaciones y medios",
        children: ["Telefonía móvil", "Radiodifusión", "Producción audiovisual"],
      },
    ],
  },
  {
    name: "Actividades financieras y de seguros",
    children: [
      {
        name: "Servicios financieros",
        children: ["Bancos", "Fintech", "Cooperativas"],
      },
      {
        name: "Seguros y fondos de pensiones",
        children: ["Seguros de vida", "Pensiones"],
      },
    ],
  },
];
