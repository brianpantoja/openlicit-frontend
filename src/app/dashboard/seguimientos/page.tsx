"use client";

import {
  Eye,
  Trash2,
  Share2,
  Bell,
  ChevronDown,
  CalendarIcon,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Calendar } from "@/shared/ui/calendar";

export default function SeguimientoPage() {
  const [estadosSeleccionados, setEstadosSeleccionados] = useState<string[]>(
    []
  );
  const [entidadesSeleccionadas, setEntidadesSeleccionadas] = useState<
    string[]
  >([]);
  const [mostrarEstado, setMostrarEstado] = useState(false);
  const [mostrarEntidad, setMostrarEntidad] = useState(false);
  const [mostrarCalendario, setMostrarCalendario] = useState(false);
  const [fechaSeleccionada, setFechaSeleccionada] = useState<Date | undefined>(
    undefined
  );

  const calendarRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node)
      ) {
        setMostrarCalendario(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSeleccion = (
    lista: string[],
    setLista: React.Dispatch<React.SetStateAction<string[]>>,
    opcion: string
  ) => {
    if (lista.includes(opcion)) {
      setLista(lista.filter((item) => item !== opcion));
    } else {
      setLista([...lista, opcion]);
    }
  };

  const estados = [
    "Publicado",
    "Proceso adjudicado y celebrado",
    "Proceso cancelado",
    "Obsoleto",
  ];
  const entidades = [
    "Ministerio de educación",
    "Alcaldía de Neiva",
    "Gobernación del Huila",
  ];

  const seguimientos = [
    {
      id: 1,
      titulo: "Adquisición de software educativo",
      entidad: "Ministerio de educación",
      publicacion: "Cierre 10 Oct 2025",
      estado: "Publicado",
    },
    {
      id: 2,
      titulo: "Implementación de red de datos",
      entidad: "Alcaldía de Neiva",
      publicacion: "Cierre 15 Dic 2025",
      estado: "Proceso adjudicado y celebrado",
    },
    {
      id: 3,
      titulo: "Compra de equipos tecnológicos",
      entidad: "Gobernación del Huila",
      publicacion: "Cierre 10 Ene 2026",
      estado: "Proceso cancelado",
    },
  ];

  // Filtrar según los seleccionados
  const seguimientosFiltrados = seguimientos.filter((item) => {
    const coincideEstado =
      estadosSeleccionados.length === 0 ||
      estadosSeleccionados.includes(item.estado);
    const coincideEntidad =
      entidadesSeleccionadas.length === 0 ||
      entidadesSeleccionadas.includes(item.entidad);
    return coincideEstado && coincideEntidad;
  });

  return (
    <div className="min-h-screen p-4 md:p-8">
      <h1 className="text-teal-900 font-bold text-3xl mb-10">
        Mis seguimientos
      </h1>

      {/* Sección superior*/}
      <div className="bg-teal-800 text-white rounded-xl p-6 md:p-8 mb-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 w-full">
          <div className="flex flex-col sm:flex-row gap-8 text-center w-full lg:w-auto justify-center">
            <div>
              <p className="text-2xl font-bold">12</p>
              <p className="text-sm whitespace-nowrap">
                Total de contratos <br /> seguidos
              </p>
            </div>
            <div className="border-t sm:border-t-0 sm:border-l border-white sm:pl-8 sm:ml-4 pt-4 sm:pt-0">
              <p className="text-2xl font-bold">5</p>
              <p className="text-sm whitespace-nowrap">
                Cierres próximos <br /> (8 días)
              </p>
            </div>
            <div className="border-t sm:border-t-0 sm:border-l border-white sm:pl-8 sm:ml-4 pt-4 sm:pt-0"></div>
          </div>

          {/* Filtros */}
          <div className="flex flex-wrap justify-center lg:justify-end items-center gap-4 w-full lg:w-auto">
            {/* Filtro Estado */}
            <div className="relative w-full sm:w-auto">
              <button
                onClick={() => {
                  setMostrarEstado(!mostrarEstado);
                  setMostrarEntidad(false);
                  setMostrarCalendario(false);
                }}
                className="w-full sm:w-auto bg-teal-700 px-4 py-2 rounded-lg flex items-center justify-center gap-1 hover:bg-teal-600 transition-colors"
              >
                Estado <ChevronDown size={16} />
              </button>
              {mostrarEstado && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-teal-800 rounded-lg shadow-lg w-48 z-20 p-2">
                  {estados.map((opcion) => (
                    <label
                      key={opcion}
                      className="flex items-center gap-2 px-2 py-1 hover:bg-teal-700 rounded cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={estadosSeleccionados.includes(opcion)}
                        onChange={() =>
                          toggleSeleccion(
                            estadosSeleccionados,
                            setEstadosSeleccionados,
                            opcion
                          )
                        }
                      />
                      <span>{opcion}</span>
                    </label>
                  ))}
                  <button
                    onClick={() => setMostrarEstado(false)}
                    className="w-full mt-2 bg-teal-700 py-1 rounded-lg hover:bg-teal-600"
                  >
                    Aplicar
                  </button>
                </div>
              )}
            </div>

            {/* Filtro Entidad */}
            <div className="relative w-full sm:w-auto">
              <button
                onClick={() => {
                  setMostrarEntidad(!mostrarEntidad);
                  setMostrarEstado(false);
                  setMostrarCalendario(false);
                }}
                className="w-full sm:w-auto bg-teal-700 px-4 py-2 rounded-lg flex items-center justify-center gap-1 hover:bg-teal-600 transition-colors"
              >
                Entidad <ChevronDown size={16} />
              </button>

              {mostrarEntidad && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-teal-800 rounded-lg shadow-lg w-48 z-20 p-2">
                  {entidades.map((opcion) => (
                    <label
                      key={opcion}
                      className="flex items-center gap-2 px-2 py-1 hover:bg-teal-700 rounded cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={entidadesSeleccionadas.includes(opcion)}
                        onChange={() =>
                          toggleSeleccion(
                            entidadesSeleccionadas,
                            setEntidadesSeleccionadas,
                            opcion
                          )
                        }
                      />
                      <span>{opcion}</span>
                    </label>
                  ))}
                  <button
                    onClick={() => setMostrarEntidad(false)}
                    className="w-full mt-2 bg-teal-700 py-1 rounded-lg hover:bg-teal-600"
                  >
                    Aplicar
                  </button>
                </div>
              )}
            </div>

            {/* Filtro Fecha */}
            <div className="relative w-full sm:w-auto">
              <button
                onClick={() => {
                  setMostrarCalendario(!mostrarCalendario);
                  setMostrarEntidad(false);
                  setMostrarEstado(false);
                }}
                className="w-full sm:w-auto bg-teal-700 px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-teal-600 transition-colors whitespace-nowrap"
              >
                <CalendarIcon size={16} />
                {fechaSeleccionada
                  ? fechaSeleccionada.toLocaleDateString("es-CO")
                  : "Fecha de cierre"}
              </button>

              {mostrarCalendario && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 mt-2 z-50"
                  ref={calendarRef}
                >
                  <Calendar
                    mode="single"
                    selected={fechaSeleccionada}
                    onSelect={(date) => {
                      setFechaSeleccionada(date);
                      setMostrarCalendario(false);
                    }}
                    className="bg-white text-teal-900 rounded-xl p-3 w-70"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Cards de seguimiento */}
      <div className="flex flex-col gap-4">
        {seguimientos.map((item) => (
          <div
            key={item.id}
            className="bg-teal-800 text-white p-8 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center"
          >
            <div>
              <h2 className="text-lg font-semibold">{item.titulo}</h2>
              <p className="text-sm text-gray-200">{item.entidad}</p>
              <p className="text-xs mt-1">{item.publicacion}</p>
            </div>

            <div className="flex items-center gap-3 mt-3 md:mt-0">
              <span className="bg-teal-700 text-xs px-3 py-1 rounded-full">
                {item.estado}
              </span>
              <div className="flex items-center gap-3">
                <Eye
                  size={18}
                  className="cursor-pointer hover:text-teal-300 transition-transform transform hover:-translate-y-1 duration-300"
                />
                <Bell
                  size={18}
                  className="cursor-pointer hover:text-teal-300 transition-transform transform hover:-translate-y-1 duration-300"
                />
                <Trash2
                  size={18}
                  className="cursor-pointer hover:text-teal-300 transition-transform transform hover:-translate-y-1 duration-300"
                />
                <Share2
                  size={18}
                  className="cursor-pointer hover:text-teal-300 transition-transform transform hover:-translate-y-1 duration-300"
                />
              </div>
            </div>
          </div>
        ))}
        {seguimientosFiltrados.length === 0 && (
          <p className="text-gray-600 text-sm text-center mt-6">
            No hay contratos que coincidan con los filtros seleccionados.
          </p>
        )}
      </div>
    </div>
  );
}
