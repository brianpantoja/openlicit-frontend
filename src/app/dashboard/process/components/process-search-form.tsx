// src/app/dashboard/process/components/process-search-form.tsx
"use client";

import { useRef } from "react";
import {
  Search,
  Filter,
  ChevronDown,
  BrushCleaning,
  Loader2,
} from "lucide-react";
import { LicitacionesDatePicker } from "@/shared/ui/licitaciones";
import { SearchProcesoRequest, CatalogoItem } from "@/core/types/process";
import {
  formatCurrencyInput,
  parseCurrencyInput,
} from "@/shared/utilities/process-formatters";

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

interface ProcessSearchFormProps {
  filters: {
    estadoSeleccionado: string;
    tipoSeleccionado: string;
    mostrarFiltros: boolean;
    openDropdown: string | null;
    unspscCode: string;
    objetoProceso: string;
    cuantiaMin: string;
    cuantiaMax: string;
    datosEntidad: string;
    datosProceso: string;
    region: string;
    tituloProceso: string;
    fechaPublicacionDesde: Date | undefined;
    fechaPublicacionHasta: Date | undefined;
    fechaOfertasDesde: Date | undefined;
    fechaOfertasHasta: Date | undefined;
    fechaAperturaDesde: Date | undefined;
    fechaAperturaHasta: Date | undefined;
  };
  catalogos: {
    estados: CatalogoItem[];
    tipos: CatalogoItem[];
  };
  validationErrors: {
    [key: string]: string | undefined;
  };
  hasErrors: boolean;
  onSearch: (params: SearchProcesoRequest) => void;
  onClear: () => void;
  onFilterChange: (key: FilterKey, value: any) => void;
  loading: boolean;
  catalogosLoading?: boolean;
  hasResults?: boolean;
}

export const ProcessSearchForm = ({
  filters,
  catalogos,
  validationErrors,
  hasErrors,
  onSearch,
  onClear,
  onFilterChange,
  loading,
  catalogosLoading = false,
  hasResults = false,
}: ProcessSearchFormProps) => {
  const handleBuscar = () => {
    console.log("🔍 DEBUG - Estado seleccionado:", filters.estadoSeleccionado);
    console.log("🔍 DEBUG - Catálogo de estados:", catalogos.estados);
    console.log(
      "🔍 DEBUG - Estado encontrado:",
      catalogos.estados.find((e) => e.name === filters.estadoSeleccionado)
    );

    const searchParams: SearchProcesoRequest = {
      searchText: filters.datosProceso || undefined,
      unspscCode: filters.unspscCode || undefined,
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
      basePriceMin: filters.cuantiaMin
        ? parseCurrencyInput(filters.cuantiaMin)
        : undefined,
      basePriceMax: filters.cuantiaMax
        ? parseCurrencyInput(filters.cuantiaMax)
        : undefined,
      page: 1,
      limit: 10,
    };

    console.log("🔍 DEBUG - Parámetros finales:", searchParams);
    onSearch(searchParams);
  };

  const handleLimpiar = () => {
    onClear();
  };

  const handleCurrencyInput = (
    value: string,
    field: "cuantiaMin" | "cuantiaMax"
  ) => {
    const formattedValue = formatCurrencyInput(value);
    onFilterChange(field, formattedValue);
  };

  const handleTextInput = (value: string, field: FilterKey) => {
    onFilterChange(field, value);
  };

  const toggleDropdown = (dropdown: string) => {
    // Si el dropdown ya está abierto, lo cerramos
    if (filters.openDropdown === dropdown) {
      onFilterChange("openDropdown", null);
    } else {
      // Si no, abrimos el nuevo dropdown
      onFilterChange("openDropdown", dropdown);
    }
  };

  const selectEstado = (estado: string) => {
    console.log("✅ Estado seleccionado:", estado);
    onFilterChange("estadoSeleccionado", estado);
    // Cerramos el dropdown después de seleccionar
    setTimeout(() => {
      onFilterChange("openDropdown", null);
    }, 100);
  };

  const selectTipo = (tipo: string) => {
    console.log("✅ Tipo seleccionado:", tipo);
    onFilterChange("tipoSeleccionado", tipo);
    // Cerramos el dropdown después de seleccionar
    setTimeout(() => {
      onFilterChange("openDropdown", null);
    }, 100);
  };

  const toggleFiltros = () => {
    onFilterChange("mostrarFiltros", !filters.mostrarFiltros);
  };

  // Función para obtener clases CSS basadas en errores
  const getInputClasses = (fieldName: string) => {
    const baseClasses =
      "w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2";
    const errorClasses =
      "border-red-500 focus:ring-red-300 focus:border-red-500";
    const normalClasses =
      "border-teal-300 focus:ring-teal-300 focus:border-teal-500";

    return validationErrors[fieldName]
      ? `${baseClasses} ${errorClasses}`
      : `${baseClasses} ${normalClasses}`;
  };

  return (
    <div>
      <p className="text-gray-600 mb-6 text-sm text-center sm:text-left">
        Utilice los filtros para encontrar el proceso que necesita.
      </p>

      {/* Filtros principales */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Código UNSPSC */}
        <div>
          <label className="text-sm font-semibold text-gray-700">
            Código UNSPSC
          </label>
          <input
            type="text"
            placeholder="Ej: 80161500"
            value={filters.unspscCode}
            onChange={(e) => handleTextInput(e.target.value, "unspscCode")}
            className={getInputClasses("unspscCode")}
          />
          {validationErrors.unspscCode && (
            <p className="text-red-500 text-xs mt-1 flex items-center">
              ⚠️ {validationErrors.unspscCode}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-700">
            Objeto de proceso
          </label>
          <input
            type="text"
            placeholder="Ej: Consultoría, Suministro de materiales"
            value={filters.objetoProceso}
            onChange={(e) => handleTextInput(e.target.value, "objetoProceso")}
            className={getInputClasses("objetoProceso")} // ✅ CAMBIA ESTA LÍNEA
          />
          {validationErrors.objetoProceso && ( // ✅ AÑADE ESTE BLOQUE
            <p className="text-red-500 text-xs mt-1 flex items-center">
              ⚠️ {validationErrors.objetoProceso}
            </p>
          )}
        </div>

        {/* Cuantía Mínima */}
        <div>
          <label className="text-sm font-semibold text-gray-700">
            Cuantía Mínima
          </label>
          <input
            type="text"
            placeholder="$ 1,000,000"
            value={filters.cuantiaMin}
            onChange={(e) => handleCurrencyInput(e.target.value, "cuantiaMin")}
            className={getInputClasses("cuantiaMin")}
          />
          {validationErrors.cuantiaMin && (
            <p className="text-red-500 text-xs mt-1 flex items-center">
              ⚠️ {validationErrors.cuantiaMin}
            </p>
          )}
        </div>

        {/* Cuantía Máxima */}
        <div>
          <label className="text-sm font-semibold text-gray-700">
            Cuantía Máxima
          </label>
          <input
            type="text"
            placeholder="$ 10,000,000"
            value={filters.cuantiaMax}
            onChange={(e) => handleCurrencyInput(e.target.value, "cuantiaMax")}
            className={getInputClasses("cuantiaMax")}
          />
          {validationErrors.cuantiaMax && (
            <p className="text-red-500 text-xs mt-1 flex items-center">
              ⚠️ {validationErrors.cuantiaMax}
            </p>
          )}
          {validationErrors.basePriceMin && (
            <p className="text-red-500 text-xs mt-1 flex items-center">
              ⚠️ {validationErrors.basePriceMin}
            </p>
          )}
        </div>
      </div>

      {/* Botón Mostrar más filtros */}
      <div className="mt-4 flex justify-between items-center flex-wrap gap-2">
        <button
          onClick={toggleFiltros}
          className="text-teal-600 text-sm font-medium flex items-center gap-1 hover:underline"
        >
          <Filter className="h-4 w-4" />
          {filters.mostrarFiltros ? "Ocultar filtros" : "Mostrar más filtros"}
        </button>
      </div>

      {/* Filtros adicionales */}
      {filters.mostrarFiltros && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 relative">
          {/* Datos entidad y proceso */}
          <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700">
                Datos de la entidad
              </label>
              <div className="flex items-center gap-2 mt-1">
                <input
                  type="text"
                  placeholder="Buscar por nombre o número de documento"
                  value={filters.datosEntidad}
                  onChange={(e) =>
                    handleTextInput(e.target.value, "datosEntidad")
                  }
                  className="w-full rounded-lg border border-teal-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 focus:border-teal-500"
                />
                <button
                  type="button"
                  className="flex items-center justify-center bg-teal-600 hover:bg-teal-700 text-white rounded-lg p-2 transition shadow-md"
                >
                  <Search size={18} />
                </button>
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700">
                Datos del proceso
              </label>
              <input
                type="text"
                placeholder="Buscar por el número de proceso, la descripción o la región"
                value={filters.datosProceso}
                onChange={(e) =>
                  handleTextInput(e.target.value, "datosProceso")
                }
                className="w-full rounded-lg border border-teal-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 focus:border-teal-500 mt-1"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700">
              Región
            </label>
            <input
              type="text"
              placeholder="Buscar por nombre"
              value={filters.region}
              onChange={(e) => handleTextInput(e.target.value, "region")}
              className="w-full mt-1 rounded-lg border border-teal-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 focus:border-teal-500"
            />
          </div>

          {/* Estado */}
          {/* Estado */}
          <div className="relative">
            <label className="text-sm font-semibold text-gray-700">
              Estado
              {catalogosLoading && (
                <span className="text-xs text-gray-500 ml-2">
                  (Cargando...)
                </span>
              )}
            </label>
            <button
              type="button"
              onClick={() => toggleDropdown("estado")}
              disabled={catalogosLoading}
              className="w-full mt-1 flex justify-between items-center rounded-lg border border-teal-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 focus:border-teal-500 hover:bg-teal-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span
                className={
                  filters.estadoSeleccionado === "Seleccione"
                    ? "text-gray-400"
                    : "text-gray-700"
                }
              >
                {catalogosLoading ? "Cargando..." : filters.estadoSeleccionado}
              </span>
              {catalogosLoading ? (
                <Loader2 className="h-4 w-4 animate-spin text-teal-700" />
              ) : (
                <ChevronDown
                  size={18}
                  className={`text-teal-700 transition-transform ${
                    filters.openDropdown === "estado" ? "rotate-180" : ""
                  }`}
                />
              )}
            </button>

            {filters.openDropdown === "estado" && !catalogosLoading && (
              <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto z-50">
                {" "}
                {/* Aumenté z-index */}
                <div
                  className={`px-3 py-2 text-sm cursor-pointer transition-colors ${
                    filters.estadoSeleccionado === "Seleccione"
                      ? "bg-teal-100 text-teal-700 font-medium"
                      : "hover:bg-teal-50 text-gray-700"
                  }`}
                  onClick={() => selectEstado("Seleccione")}
                >
                  ⬜ Seleccione
                </div>
                {catalogos.estados.length === 0 ? (
                  <div className="px-3 py-2 text-sm text-gray-500 text-center">
                    No hay estados disponibles
                  </div>
                ) : (
                  catalogos.estados.map((estado) => (
                    <div
                      key={estado.id}
                      className={`px-3 py-2 text-sm cursor-pointer transition-colors ${
                        filters.estadoSeleccionado === estado.name
                          ? "bg-teal-100 text-teal-700 font-medium"
                          : "hover:bg-teal-50 text-gray-700"
                      }`}
                      onClick={() => selectEstado(estado.name)}
                    >
                      {filters.estadoSeleccionado === estado.name
                        ? "✅ "
                        : "◯ "}
                      {estado.name}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Tipo de proceso */}
          {/* Tipo de proceso */}
          <div className="relative">
            <label className="text-sm font-semibold text-gray-700">
              Tipo de proceso
              {catalogosLoading && (
                <span className="text-xs text-gray-500 ml-2">
                  (Cargando...)
                </span>
              )}
            </label>
            <button
              type="button"
              onClick={() => toggleDropdown("tipo")}
              disabled={catalogosLoading}
              className="w-full mt-1 flex justify-between items-center rounded-lg border border-teal-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 focus:border-teal-500 hover:bg-teal-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span
                className={
                  filters.tipoSeleccionado === "Seleccione"
                    ? "text-gray-400"
                    : "text-gray-700"
                }
              >
                {catalogosLoading ? "Cargando..." : filters.tipoSeleccionado}
              </span>
              {catalogosLoading ? (
                <Loader2 className="h-4 w-4 animate-spin text-teal-700" />
              ) : (
                <ChevronDown
                  size={18}
                  className={`text-teal-700 transition-transform ${
                    filters.openDropdown === "tipo" ? "rotate-180" : ""
                  }`}
                />
              )}
            </button>

            {filters.openDropdown === "tipo" && !catalogosLoading && (
              <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto z-50">
                <div
                  className={`px-3 py-2 text-sm cursor-pointer transition-colors ${
                    filters.tipoSeleccionado === "Seleccione"
                      ? "bg-teal-100 text-teal-700 font-medium"
                      : "hover:bg-teal-50 text-gray-700"
                  }`}
                  onClick={() => selectTipo("Seleccione")}
                >
                  ⬜ Seleccione
                </div>
                {catalogos.tipos.length === 0 ? (
                  <div className="px-3 py-2 text-sm text-gray-500 text-center">
                    No hay tipos disponibles
                  </div>
                ) : (
                  catalogos.tipos.map((tipo) => (
                    <div
                      key={tipo.id}
                      className={`px-3 py-2 text-sm cursor-pointer transition-colors ${
                        filters.tipoSeleccionado === tipo.name
                          ? "bg-teal-100 text-teal-700 font-medium"
                          : "hover:bg-teal-50 text-gray-700"
                      }`}
                      onClick={() => selectTipo(tipo.name)}
                    >
                      {filters.tipoSeleccionado === tipo.name ? "✅ " : "◯ "}
                      {tipo.name}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700">
              Título del proceso
            </label>
            <input
              type="text"
              placeholder="Ej: Contrato de suministro"
              value={filters.tituloProceso}
              onChange={(e) => handleTextInput(e.target.value, "tituloProceso")}
              className="w-full mt-1 rounded-lg border border-teal-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 focus:border-teal-500"
            />
          </div>

          {/* Fechas */}
          <LicitacionesDatePicker label="Fecha de publicación (Desde)" />
          <LicitacionesDatePicker label="Fecha de publicación (Hasta)" />
          <LicitacionesDatePicker label="Fecha de presentación de ofertas (Desde)" />
          <LicitacionesDatePicker label="Fecha de presentación de ofertas (Hasta)" />
          <LicitacionesDatePicker label="Fecha de apertura (Desde)" />
          <LicitacionesDatePicker label="Fecha de apertura (Hasta)" />
        </div>
      )}

      <div
        className={`${
          filters.mostrarFiltros ? "mt-8" : "mt-4"
        } flex flex-col sm:flex-row justify-center sm:justify-end gap-3`}
      >
        {/* Botón Limpiar */}
        {(hasResults ||
          filters.estadoSeleccionado !== "Seleccione" ||
          filters.tipoSeleccionado !== "Seleccione") && (
          <button
            onClick={handleLimpiar}
            className="flex items-center gap-2 bg-teal-100 text-gray-800 text-sm font-medium 
         px-5 py-2 rounded-lg hover:bg-teal-200 transition w-full sm:w-auto justify-center"
          >
            <BrushCleaning className="h-4 w-4" />
            Limpiar
          </button>
        )}

        {/* Botón Buscar - DESHABILITADO si hay errores */}
        <button
          onClick={handleBuscar}
          disabled={loading || hasErrors}
          className="flex items-center gap-2 bg-teal-600 text-white text-sm font-medium 
       px-5 py-2 rounded-lg hover:bg-teal-700 transition w-full sm:w-auto justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Search className="h-4 w-4" />
          )}
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </div>

      {/* Mensaje general de errores */}
      {hasErrors && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 text-sm text-center">
            ⚠️ Por favor corrige los errores en el formulario antes de buscar
          </p>
        </div>
      )}
    </div>
  );
};
