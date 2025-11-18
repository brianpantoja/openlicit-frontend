// src/core/services/tracking.service.ts
import {
  Tracking,
  CreateTrackingDto,
  UpdateTrackingDto,
  TrackingQueryDto,
  TrackingResponse,
} from "@/core/types/tracking";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

// Función de fetch segura con manejo de errores
async function fetchWithAuth<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  console.log(`🌐 [SERVICE] Fetching: ${url}`, {
    method: options.method,
    body: options.body ? JSON.parse(options.body as string) : undefined
  });

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    credentials: "include",
  });

  console.log(`📨 [SERVICE] Response status: ${response.status} ${response.statusText}`);

  // Si la respuesta está vacía (status 204) o no hay contenido, retornar null
  if (response.status === 204 || response.headers.get('content-length') === '0') {
    console.log('📭 [SERVICE] Respuesta vacía, retornando null');
    return null as T;
  }

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`❌ [SERVICE] HTTP ${response.status}:`, errorText);
    throw new Error(
      `HTTP ${response.status}: ${errorText || "Error desconocido"}`
    );
  }

  try {
    const data = await response.json();
    console.log('✅ [SERVICE] Response data:', data);
    return data;
  } catch (jsonError) {
    console.error('❌ [SERVICE] Error parsing JSON:', jsonError);
    // Si no se puede parsear JSON pero la respuesta fue exitosa, retornar null
    if (response.ok) {
      console.log('📭 [SERVICE] Respuesta exitosa pero sin JSON, retornando null');
      return null as T;
    }
    throw new Error('Error parsing JSON response');
  }
}

export const trackingService = {
  async createTracking(
    createTrackingDto: CreateTrackingDto
  ): Promise<Tracking> {
    console.log("📝 [SERVICE] Creando seguimiento:", createTrackingDto);
    return fetchWithAuth<Tracking>(`${API_BASE_URL}/api/tracking`, {
      method: "POST",
      body: JSON.stringify(createTrackingDto),
    });
  },

  async getTrackings(query?: TrackingQueryDto): Promise<TrackingResponse> {
    const queryParams = new URLSearchParams();

    if (query) {
      Object.entries(query).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, value.toString());
        }
      });
    }

    const url = `${API_BASE_URL}/api/tracking${
      queryParams.toString() ? `?${queryParams.toString()}` : ""
    }`;

    console.log("🔍 [SERVICE] Obteniendo seguimientos desde:", url);

    try {
      const response = await fetchWithAuth<TrackingResponse>(url);
      console.log("✅ [SERVICE] Seguimientos obtenidos:", {
        total: response?.total,
        dataLength: response?.data?.length,
      });
      return response || { data: [], total: 0, page: 1, limit: 10, totalPages: 0 };
    } catch (error) {
      console.error("❌ [SERVICE] Error obteniendo seguimientos:", error);
      throw error;
    }
  },

  async getTracking(id: number): Promise<Tracking> {
    console.log(`🔍 [SERVICE] Obteniendo tracking ID: ${id}`);
    return fetchWithAuth<Tracking>(`${API_BASE_URL}/api/tracking/${id}`);
  },

  async updateTracking(
    id: number,
    updateTrackingDto: UpdateTrackingDto
  ): Promise<Tracking> {
    console.log(`✏️ [SERVICE] Actualizando tracking ${id}:`, updateTrackingDto);
    return fetchWithAuth<Tracking>(`${API_BASE_URL}/api/tracking/${id}`, {
      method: "PUT",
      body: JSON.stringify(updateTrackingDto),
    });
  },

  async deleteTracking(id: number): Promise<void> {
    console.log(`🗑️ [SERVICE] Eliminando tracking ID: ${id}`);
    await fetchWithAuth(`${API_BASE_URL}/api/tracking/${id}`, {
      method: "DELETE",
    });
  },

  async toggleFavorite(id: number): Promise<Tracking> {
    console.log(`⭐ [SERVICE] Alternando favorito para tracking ID: ${id}`);
    return fetchWithAuth<Tracking>(`${API_BASE_URL}/api/tracking/${id}/favorite`, {
      method: "PUT",
    });
  },

  async getTrackingByProcessId(processId: string): Promise<Tracking | null> {
    console.log(`🔍 [SERVICE] Buscando tracking por processId: ${processId}`);
    try {
      const result = await fetchWithAuth<Tracking | null>(
        `${API_BASE_URL}/api/tracking/process/${processId}`
      );
      console.log(`📭 [SERVICE] Resultado para processId ${processId}:`, result);
      return result;
    } catch (error) {
      if (error instanceof Error && error.message.includes("404")) {
        console.log(`📭 [SERVICE] No se encontró tracking para processId: ${processId}`);
        return null;
      }
      console.error(`❌ [SERVICE] Error buscando tracking por processId:`, error);
      throw error;
    }
  },
};
