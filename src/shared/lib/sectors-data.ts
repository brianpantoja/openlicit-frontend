export interface Activity {
  id: number;
  name: string;
}

export interface Subsector {
  id: number;
  name: string;
  activities: Activity[];
}

export interface Sector {
  id: number;
  name: string;
  subsectors: Subsector[];
}

export const sectorsData: Sector[] = [
  {
    id: 1,
    name: "Construcción",
    subsectors: [
      {
        id: 11,
        name: "Obras civiles",
        activities: [
          { id: 111, name: "Carreteras" },
          { id: 112, name: "Puentes" },
          { id: 113, name: "Edificaciones" },
        ],
      },
      {
        id: 12,
        name: "Servicios complementarios",
        activities: [
          { id: 121, name: "Topografía" },
          { id: 122, name: "Supervisión de obras" },
        ],
      },
    ],
  },
  {
    id: 2,
    name: "Tecnología",
    subsectors: [
      {
        id: 21,
        name: "Software",
        activities: [
          { id: 211, name: "Desarrollo web" },
          { id: 212, name: "Aplicaciones móviles" },
        ],
      },
      {
        id: 22,
        name: "Hardware",
        activities: [
          { id: 221, name: "Fabricación" },
          { id: 222, name: "Distribución" },
        ],
      },
    ],
  },
];
