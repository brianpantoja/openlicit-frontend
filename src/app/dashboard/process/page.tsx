// src/app/dashboard/process/page.tsx
"use client";

import { useProcessSearch } from "@/shared/hooks/use-process-search";
import { ProcessSearchForm } from "./components/process-search-form";
import { ProcessResultsTable } from "./components/process-results-table";
import { SearchProcesoRequest } from "@/core/types/process";
import { parseCurrencyInput } from "@/shared/utilities/process-formatters";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

type FilterKey =
  | "estadoSeleccionado"
  | "tipoSeleccionado"
  | "mostrarFiltros"
  | "openDropdown"
  | "unspscCode"
  | "objetoProceso"
  | "cuantiaMin"
  | "cuantiaMax"
  | "datosEntidad"
  | "datosProceso"
  | "region"
  | "tituloProceso"
  | "fechaPublicacionDesde"
  | "fechaPublicacionHasta"
  | "fechaOfertasDesde"
  | "fechaOfertasHasta"
  | "fechaAperturaDesde"
  | "fechaAperturaHasta";

export default function BuscarPorProceso() {
  const {
    resultados,
    pagination,
    filters,
    catalogos,
    validationErrors,
    hasErrors,
    loading,
    catalogosLoading,

    performSearch,
    clearSearch,
    updateFilter,
  } = useProcessSearch();

  const handleSearch = (searchParams: SearchProcesoRequest) => {
    performSearch(searchParams);
  };

  const handleFilterChange = (key: FilterKey, value: string | Date | boolean | null | undefined) => {
    updateFilter(key, value);
  };

  const handlePageChange = (page: number) => {
    // Función auxiliar para formatear fechas a string ISO
    const formatDate = (date: Date | undefined): string | undefined => {
      return date ? date.toISOString().split("T")[0] : undefined;
    };

    // Construir parámetros de búsqueda para la paginación
    const searchParams: SearchProcesoRequest = {
      searchText: filters.datosProceso || undefined,
      entityName: filters.datosEntidad || undefined,
      processTitle: filters.tituloProceso || undefined,
      processDescription: filters.objetoProceso || undefined,

      unspscCode: filters.unspscCode || undefined,

      // Buscar IDs de estado y tipo basados en los nombres seleccionados
      processTypeId:
        filters.tipoSeleccionado !== "Seleccione"
          ? catalogos.tipos.find((t) => t.name === filters.tipoSeleccionado)?.id
          : undefined,
      statusId:
        filters.estadoSeleccionado !== "Seleccione"
          ? catalogos.estados.find((e) => e.name === filters.estadoSeleccionado)
              ?.id
          : undefined,

      region: filters.region || undefined,

      // Convertir valores de cuantía a números
      basePriceMin: filters.cuantiaMin
        ? parseCurrencyInput(filters.cuantiaMin)
        : undefined,
      basePriceMax: filters.cuantiaMax
        ? parseCurrencyInput(filters.cuantiaMax)
        : undefined,

      // Convertir fechas a formato string para la API
      publicationDateFrom: formatDate(filters.fechaPublicacionDesde),
      publicationDateTo: formatDate(filters.fechaPublicacionHasta),
      offerReceptionDateFrom: formatDate(filters.fechaOfertasDesde),
      offerReceptionDateTo: formatDate(filters.fechaOfertasHasta),
      estimatedOpeningDateFrom: formatDate(filters.fechaAperturaDesde),
      estimatedOpeningDateTo: formatDate(filters.fechaAperturaHasta),

      page: page,
      limit: pagination.limit,
    };

    performSearch(searchParams);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50">
      {/* Navegación de regreso al dashboard */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Link
          href={ROUTES.DASHBOARD}
          className="inline-flex items-center gap-2 text-teal-700 hover:text-teal-900 transition-colors font-medium mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver al Dashboard</span>
        </Link>
      </div>

      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Encabezado de la sección */}
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border-b border-gray-200 px-6 py-4">
            <h2 className="text-xl sm:text-2xl font-bold text-teal-800">
              Buscar por proceso
            </h2>
            <p className="text-teal-600 text-sm mt-1">
              Utiliza los filtros para encontrar procesos de contratación específicos
            </p>
          </div>

          {/* Formulario de búsqueda */}
          <div className="p-6">
            <ProcessSearchForm
              filters={filters}
              catalogos={catalogos}
              validationErrors={validationErrors}
              hasErrors={hasErrors}
              onSearch={handleSearch}
              onClear={clearSearch}
              onFilterChange={handleFilterChange}
              loading={loading}
              catalogosLoading={catalogosLoading}
              hasResults={resultados.length > 0}
            />
          </div>

          {/* Resultados de búsqueda */}
          <div className="px-6 pb-6">
            {resultados.length > 0 && (
              <div className="mt-6 border-t border-gray-200 pt-6">
                <ProcessResultsTable
                  resultados={resultados}
                  pagination={pagination}
                  onPageChange={handlePageChange}
                />
              </div>
            )}

            {resultados.length === 0 && !loading && (
              <div className="mt-8 text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-gray-400 mb-3">
                  <svg
                    className="w-16 h-16 mx-auto"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-600 mb-2">
                  No se encontraron resultados
                </h3>
                <p className="text-gray-500 text-sm">
                  Realice una búsqueda para ver los procesos de contratación disponibles
                </p>
              </div>
            )}

            {loading && resultados.length === 0 && (
              <div className="mt-8 text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
                <p className="text-gray-600 font-medium">
                  Buscando procesos...
                </p>
                <p className="text-gray-500 text-sm mt-1">
                  Esto puede tomar unos segundos
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
