// src/app/dashboard/process/hooks/use-process-search.ts
"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { procesoService } from "@/core/services/process.service";
import { SearchProcesoRequest, ProcesoResponse, CatalogoItem } from "@/core/types/process";
import { searchProcessSchema } from "@/shared/utilities/process-validators";
import { parseCurrencyInput } from "@/shared/utilities/process-formatters"; 

interface ProcessSearchState {
  resultados: ProcesoResponse[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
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
}

type FilterKey = keyof ProcessSearchState['filters'];

export const useProcessSearch = () => {
  const [state, setState] = useState<ProcessSearchState>({
    resultados: [],
    pagination: { page: 1, limit: 10, total: 0, totalPages: 0 },
    filters: {
      estadoSeleccionado: "Seleccione",
      tipoSeleccionado: "Seleccione",
      mostrarFiltros: false,
      openDropdown: null,
      
      unspscCode: "",
      objetoProceso: "",
      cuantiaMin: "",
      cuantiaMax: "",
      datosEntidad: "",
      datosProceso: "",
      region: "",
      tituloProceso: "",
      
      fechaPublicacionDesde: undefined,
      fechaPublicacionHasta: undefined,
      fechaOfertasDesde: undefined,
      fechaOfertasHasta: undefined,
      fechaAperturaDesde: undefined,
      fechaAperturaHasta: undefined,
    },
    catalogos: { estados: [], tipos: [] },
    validationErrors: {},
  });

  // Query para catálogos
  const catalogosQuery = useQuery({
    queryKey: ['process-catalogos'],
    queryFn: async () => {
      try {
        const [estados, tipos] = await Promise.all([
          procesoService.getStatuses(),
          procesoService.getProcessTypes(),
        ]);
        setState(prev => ({ 
          ...prev, 
          catalogos: { estados, tipos } 
        }));
        return { estados, tipos };
      } catch (error) {
        console.error("Error cargando catálogos:", error);
        return { estados: [], tipos: [] };
      }
    },
  });

  // Mutation para búsqueda
  const searchMutation = useMutation({
    mutationFn: (params: SearchProcesoRequest) => 
      procesoService.searchProcesses(params),
    onSuccess: (response) => {
      setState(prev => ({
        ...prev,
        resultados: response.results,
        pagination: {
          page: response.page,
          limit: response.limit,
          total: response.total,
          totalPages: response.totalPages,
        },
      }));
    },
    onError: (error) => {
      console.error("Error buscando procesos:", error);
    },
  });

  // Validación en tiempo real para campos críticos
  const validateField = (field: string, value: string) => {
    try {
      // Validación específica para UNSPSC
      if (field === 'unspscCode' && value) {
        const unspscRegex = /^\d*$/;
        if (!unspscRegex.test(value)) {
          return 'Código UNSPSC debe contener solo números';
        }
      }

      // Validación para Objeto de proceso
      if (field === 'objetoProceso' && value) {
        const objetoProcesoRegex = /^[a-zA-Z0-9\s,.-]*$/;
        if (!objetoProcesoRegex.test(value)) {
          return 'Solo se permiten letras, números y espacios';
        }
      }

      // Validación para cuantías
      if ((field === 'cuantiaMin' || field === 'cuantiaMax') && value) {
        const numericValue = parseCurrencyInput(value);
        if (isNaN(numericValue) || numericValue < 0) {
          return 'La cuantía debe ser un número válido mayor o igual a 0';
        }
      }

      // Si pasa todas las validaciones, limpiar error
      return undefined;
    } catch {
      return 'Error de validación';
    }
  };

  // Validación completa al enviar
  const validateForm = (searchParams: SearchProcesoRequest): boolean => {
    try {
      searchProcessSchema.parse(searchParams);
      setState(prev => ({ ...prev, validationErrors: {} }));
      return true;
    } catch (zodError: unknown) {
      if (zodError instanceof Error && 'errors' in zodError) {
        const errors: { [key: string]: string } = {};
        const zodErrors = (zodError as { errors: Array<{ path?: string[]; message: string }> }).errors;
        zodErrors.forEach((err) => {
          if (err.path && err.path[0]) {
            errors[err.path[0]] = err.message;
          }
        });
        setState(prev => ({ ...prev, validationErrors: errors }));
      }
      return false;
    }
  };

  // Actions
  const performSearch = (searchParams: SearchProcesoRequest) => {
    if (validateForm(searchParams)) {
      searchMutation.mutate(searchParams);
    }
  };

  const clearSearch = () => {
    setState(prev => ({
      ...prev,
      resultados: [],
      pagination: { page: 1, limit: 10, total: 0, totalPages: 0 },
      filters: {
        ...prev.filters,
        estadoSeleccionado: "Seleccione",
        tipoSeleccionado: "Seleccione",
        unspscCode: "",
        objetoProceso: "",
        cuantiaMin: "",
        cuantiaMax: "",
        datosEntidad: "",
        datosProceso: "",
        region: "",
        tituloProceso: "",
        fechaPublicacionDesde: undefined,
        fechaPublicacionHasta: undefined,
        fechaOfertasDesde: undefined,
        fechaOfertasHasta: undefined,
        fechaAperturaDesde: undefined,
        fechaAperturaHasta: undefined,
      },
      validationErrors: {},
    }));
  };

  const updateFilter = (key: FilterKey, value: string | Date | boolean | undefined | null) => {
    setState(prev => {
      const newFilters = { ...prev.filters, [key]: value };
      const newValidationErrors = { ...prev.validationErrors };
      
      // Validación en tiempo real para campos críticos
      if ((key === 'unspscCode' || key === 'objetoProceso' || key === 'cuantiaMin' || key === 'cuantiaMax') && typeof value === 'string') {
        const error = validateField(key, value);
        if (error) {
          newValidationErrors[key] = error;
        } else {
          delete newValidationErrors[key];
        }
      }

      return {
        ...prev,
        filters: newFilters,
        validationErrors: newValidationErrors,
      };
    });
  };

  // Cerrar dropdown al hacer click fuera
  /* useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (state.filters.openDropdown) {
        setState(prev => ({
          ...prev,
          filters: { ...prev.filters, openDropdown: null }
        }));
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [state.filters.openDropdown]); */

  return {
    // State
    ...state,
    loading: searchMutation.isPending,
    catalogosLoading: catalogosQuery.isLoading,
    
    // Actions
    performSearch,
    clearSearch,
    updateFilter,
    
    // Validation
    hasErrors: Object.keys(state.validationErrors).length > 0,
    
    // Mutation/Query info
    searchMutation,
    catalogosQuery,
  };
};
