// src/core/services/process.service.ts
import {
  SearchProcesoRequest,
  SearchProcesoResponse,
  CatalogoItem,
} from "@/core/types/process";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export const procesoService = {
  async searchProcesses(
    params: SearchProcesoRequest
  ): Promise<SearchProcesoResponse> {
    // ✅ DEBUG: Mostrar parámetros originales
    console.log('🔍 [FRONTEND DEBUG] Parámetros ORIGINALES recibidos:', JSON.stringify(params, null, 2));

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

    // ✅ DEBUG: Mostrar parámetros formateados
    console.log('🔍 [FRONTEND DEBUG] Parámetros FORMATEADOS para enviar:', JSON.stringify(formattedParams, null, 2));
    console.log('🔍 [FRONTEND DEBUG] URL destino:', `${API_BASE_URL}/api/procesos/search`);

    try {
      const response = await fetch(`${API_BASE_URL}/api/procesos/search`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formattedParams),
      });

      // ✅ DEBUG: Mostrar respuesta HTTP
      console.log('🔍 [FRONTEND DEBUG] Response status:', response.status, response.statusText);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ [FRONTEND DEBUG] Error response:', errorText);
        throw new Error(`Error al buscar procesos: ${response.status} ${response.statusText}`);
      }

      const responseData = await response.json();
      // ✅ DEBUG: Mostrar datos de respuesta
      console.log('✅ [FRONTEND DEBUG] Respuesta exitosa:', {
        total: responseData.total,
        resultsCount: responseData.results?.length || 0,
        page: responseData.page
      });

      return responseData;
    } catch (error) {
      console.error('❌ [FRONTEND DEBUG] Error en fetch:', error);
      throw error;
    }
  },

  formatDateForSecop(dateString: string): string {
    // Convierte de cualquier formato a YYYY-MM-DD
    const date = new Date(dateString);
    return date.toISOString().split("T")[0];
  },

  async getStatuses(): Promise<CatalogoItem[]> {
    console.log('🔍 [FRONTEND DEBUG] Obteniendo estados...');
    const response = await fetch(`${API_BASE_URL}/api/procesos/statuses`);
    if (!response.ok) {
      throw new Error("Error al obtener estados");
    }
    return response.json();
  },

  async getProcessTypes(): Promise<CatalogoItem[]> {
    console.log('🔍 [FRONTEND DEBUG] Obteniendo tipos de proceso...');
    const response = await fetch(`${API_BASE_URL}/api/procesos/process-types`);
    if (!response.ok) {
      throw new Error("Error al obtener tipos de proceso");
    }
    return response.json();
  },
};
