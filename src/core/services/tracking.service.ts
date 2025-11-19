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
    return trackingRepository.findAll(query);
  },

  async getTracking(id: number): Promise<Tracking> {
    return trackingRepository.findById(id);
  },

  async updateTracking(id: number, updateTrackingDto: UpdateTrackingDto): Promise<Tracking> {
    return trackingRepository.update(id, updateTrackingDto);
  },

  async deleteTracking(id: number): Promise<void> {
    return trackingRepository.delete(id);
  },

  async toggleFavorite(id: number): Promise<Tracking> {
    return trackingRepository.toggleFavorite(id);
  },

  async getTrackingByProcessId(processId: string): Promise<Tracking | null> {
    return trackingRepository.findByProcessId(processId);
  },
};
