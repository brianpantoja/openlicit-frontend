// src/services/procesoService.ts
import { SearchProcesoRequest, SearchProcesoResponse, CatalogoItem } from '@/core/types/process';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const procesoService = {
  async searchProcesses(params: SearchProcesoRequest): Promise<SearchProcesoResponse> {
    const queryParams = new URLSearchParams();
    
    // Agregar solo los parámetros que tienen valor
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        queryParams.append(key, value.toString());
      }
    });

    const response = await fetch(`${API_BASE_URL}/procesos/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error('Error al buscar procesos');
    }

    return response.json();
  },

  async getStatuses(): Promise<CatalogoItem[]> {
    const response = await fetch(`${API_BASE_URL}/procesos/statuses`);
    if (!response.ok) {
      throw new Error('Error al obtener estados');
    }
    return response.json();
  },

  async getProcessTypes(): Promise<CatalogoItem[]> {
    const response = await fetch(`${API_BASE_URL}/procesos/process-types`);
    if (!response.ok) {
      throw new Error('Error al obtener tipos de proceso');
    }
    return response.json();
  },
};
