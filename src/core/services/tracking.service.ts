// src/core/services/tracking.service.ts - CORREGIDO
import { 
  Tracking, 
  CreateTrackingDto, 
  UpdateTrackingDto, 
  TrackingQueryDto,
  TrackingResponse 
} from "@/core/types/tracking";
import { trackingRepository } from "@/core/repositories/tracking.repository";

export const trackingService = {
  async createTracking(createTrackingDto: CreateTrackingDto): Promise<Tracking> {
    console.log("📝 [SERVICE] Creando seguimiento:", createTrackingDto);
    return trackingRepository.create(createTrackingDto);
  },

  async getTrackings(query?: TrackingQueryDto): Promise<TrackingResponse> {
    console.log("🔍 [SERVICE] Obteniendo seguimientos:", query);
    return trackingRepository.findAll(query);
  },

  async getTracking(id: number): Promise<Tracking> {
    console.log(`🔍 [SERVICE] Obteniendo tracking ID: ${id}`);
    return trackingRepository.findById(id);
  },

  async updateTracking(id: number, updateTrackingDto: UpdateTrackingDto): Promise<Tracking> {
    console.log(`✏️ [SERVICE] Actualizando tracking ${id}:`, updateTrackingDto);
    return trackingRepository.update(id, updateTrackingDto);
  },

  async deleteTracking(id: number): Promise<void> {
    console.log(`🗑️ [SERVICE] Eliminando tracking ID: ${id}`);
    return trackingRepository.delete(id);
  },

  async toggleFavorite(id: number): Promise<Tracking> {
    console.log(`⭐ [SERVICE] Alternando favorito para tracking ID: ${id}`);
    return trackingRepository.toggleFavorite(id);
  },

  async getTrackingByProcessId(processId: string): Promise<Tracking | null> {
    console.log(`🔍 [SERVICE] Buscando tracking por processId: ${processId}`);
    return trackingRepository.findByProcessId(processId);
  },
};
