// src/core/repositories/tracking.repository.ts 
import { 
  Tracking, 
  CreateTrackingDto, 
  UpdateTrackingDto, 
  TrackingQueryDto,
  TrackingResponse 
} from "@/core/types/tracking";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export const trackingRepository = {
  // Crear un nuevo seguimiento
  async create(createTrackingDto: CreateTrackingDto): Promise<Tracking> {
    const response = await fetch(`${API_BASE_URL}/tracking`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(createTrackingDto),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText || "Error creando seguimiento"}`);
    }

    return response.json();
  },

  // Obtener todos los seguimientos con filtros opcionales
  async findAll(query?: TrackingQueryDto): Promise<TrackingResponse> {
    const queryParams = new URLSearchParams();
    
    if (query) {
      Object.entries(query).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, value.toString());
        }
      });
    }

    const url = `${API_BASE_URL}/tracking${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;
    
    const response = await fetch(url, {
      credentials: "include",
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText || "Error obteniendo seguimientos"}`);
    }

    return response.json();
  },

  // Obtener un seguimiento por ID
  async findById(id: number): Promise<Tracking> {
    const response = await fetch(`${API_BASE_URL}/tracking/${id}`, {
      credentials: "include",
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText || "Error obteniendo seguimiento"}`);
    }

    return response.json();
  },

  // Obtener seguimiento por processId - CORREGIDO
  async findByProcessId(processId: string): Promise<Tracking | null> {
    const response = await fetch(`${API_BASE_URL}/tracking/process/${processId}`, {
      credentials: "include",
    });

    console.log(`🔍 [REPO] Buscando tracking por processId: ${processId}`, {
      status: response.status,
      statusText: response.statusText,
      ok: response.ok
    });

    // Si es 404, retornar null (no encontrado)
    if (response.status === 404) {
      console.log(`📭 [REPO] No se encontró tracking para processId: ${processId}`);
      return null;
    }

    // Si no es exitosa, lanzar error
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ [REPO] Error HTTP ${response.status}:`, errorText);
      throw new Error(`HTTP ${response.status}: ${errorText || "Error obteniendo seguimiento por processId"}`);
    }

    // Verificar si la respuesta tiene contenido
    const contentLength = response.headers.get('content-length');
    if (contentLength === '0' || response.status === 204) {
      console.log(`📭 [REPO] Respuesta vacía para processId: ${processId}`);
      return null;
    }

    try {
      const data = await response.json();
      console.log(`✅ [REPO] Tracking encontrado para processId ${processId}:`, data);
      return data;
    } catch (jsonError) {
      console.error(`❌ [REPO] Error parseando JSON para processId ${processId}:`, jsonError);
      
      // Si no se puede parsear JSON pero la respuesta fue exitosa, asumir que no hay datos
      if (response.ok) {
        console.log(`📭 [REPO] Respuesta exitosa pero sin JSON válido para processId: ${processId}`);
        return null;
      }
      
      throw new Error('Error parsing JSON response');
    }
  },

  // Actualizar un seguimiento
  async update(id: number, updateTrackingDto: UpdateTrackingDto): Promise<Tracking> {
    const response = await fetch(`${API_BASE_URL}/tracking/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(updateTrackingDto),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText || "Error actualizando seguimiento"}`);
    }

    return response.json();
  },

  // Eliminar un seguimiento
  async delete(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/tracking/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText || "Error eliminando seguimiento"}`);
    }
  },

  // Alternar favorito
  async toggleFavorite(id: number): Promise<Tracking> {
    const response = await fetch(`${API_BASE_URL}/tracking/${id}/favorite`, {
      method: "PUT",
      credentials: "include",
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText || "Error alternando favorito"}`);
    }

    return response.json();
  },
};
