// src/core/services/process.service.ts
import {
  SearchProcesoRequest,
  SearchProcesoResponse,
  CatalogoItem,
  ProcesoResponse,
} from "@/core/types/process";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export const procesoService = {
  async searchProcesses(
    params: SearchProcesoRequest
  ): Promise<SearchProcesoResponse> {
    // ✅ DEBUG: Mostrar parámetros originales
    // Convertir fechas a formato YYYY-MM-DD para la API SECOP
    const formattedParams = {
      ...params,
      publicationDateFrom: params.publicationDateFrom
        ? this.formatDateForSecop(params.publicationDateFrom)
        : undefined,
      publicationDateTo: params.publicationDateTo
        ? this.formatDateForSecop(params.publicationDateTo)
        : undefined,
      offerReceptionDateFrom: params.offerReceptionDateFrom
        ? this.formatDateForSecop(params.offerReceptionDateFrom)
        : undefined,
      offerReceptionDateTo: params.offerReceptionDateTo
        ? this.formatDateForSecop(params.offerReceptionDateTo)
        : undefined,
      estimatedOpeningDateFrom: params.estimatedOpeningDateFrom
        ? this.formatDateForSecop(params.estimatedOpeningDateFrom)
        : undefined,
      estimatedOpeningDateTo: params.estimatedOpeningDateTo
        ? this.formatDateForSecop(params.estimatedOpeningDateTo)
        : undefined,
    };

    try {
      const response = await fetch(`${API_BASE_URL}/procesos/search`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formattedParams),
      });

      // ✅ DEBUG: Mostrar respuesta HTTP

      if (!response.ok) {
        throw new Error(`Error al buscar procesos: ${response.status} ${response.statusText}`);
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      throw error;
    }
  },

  formatDateForSecop(dateString: string): string {
    // Convierte de cualquier formato a YYYY-MM-DD
    const date = new Date(dateString);
    return date.toISOString().split("T")[0];
  },

  async getStatuses(): Promise<CatalogoItem[]> {
    const response = await fetch(`${API_BASE_URL}/procesos/statuses`);
    if (!response.ok) {
      throw new Error("Error al obtener estados");
    }
    return response.json();
  },

  async getProcessTypes(): Promise<CatalogoItem[]> {
    const response = await fetch(`${API_BASE_URL}/procesos/process-types`);
    if (!response.ok) {
      throw new Error("Error al obtener tipos de proceso");
    }
    return response.json();
  },
  async getProcessById(processId: string): Promise<ProcesoResponse> {
    try {
      // Usar el endpoint de búsqueda para buscar por ID específico
      const searchParams: SearchProcesoRequest = {
        searchText: processId, // Buscar por el ID del proceso
        limit: 1
      };

      const response = await this.searchProcesses(searchParams);
      
      if (response.results.length === 0) {
        throw new Error(`Proceso ${processId} no encontrado`);
      }

      return response.results[0];
    } catch (error) {
      console.error("Error obteniendo proceso por ID:", error);
      throw error;
    }
  },
};

