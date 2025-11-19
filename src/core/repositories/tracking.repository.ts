/* eslint-disable @typescript-eslint/no-explicit-any */
// src/core/repositories/tracking.repository.ts

import { 
  Tracking, 
  CreateTrackingDto, 
  UpdateTrackingDto, 
  TrackingQueryDto,
  TrackingResponse 
} from "@/core/types/tracking";
import { AxiosError } from "axios";
import { api } from "../api/axios";

export const trackingRepository = {
  // ---------------------------------------------------------
  // Crear un seguimiento
  // ---------------------------------------------------------
  async create(data: CreateTrackingDto): Promise<Tracking> {
    try {
      const res = await api.post("/tracking", data);
      return res.data;
    } catch (error) {
      throw handleApiError(error, "Error creando seguimiento");
    }
  },

  // ---------------------------------------------------------
  // Obtener todos los seguimientos con filtros
  // ---------------------------------------------------------
  async findAll(query?: TrackingQueryDto): Promise<TrackingResponse> {
    try {
      const res = await api.get("/tracking", { params: query });
      return res.data;
    } catch (error) {
      throw handleApiError(error, "Error obteniendo seguimientos");
    }
  },

  // ---------------------------------------------------------
  // Obtener por ID
  // ---------------------------------------------------------
  async findById(id: number): Promise<Tracking> {
    try {
      const res = await api.get(`/tracking/${id}`);
      return res.data;
    } catch (error) {
      throw handleApiError(error, "Error obteniendo seguimiento");
    }
  },

  // ---------------------------------------------------------
  // Obtener por processId
  // ---------------------------------------------------------
  async findByProcessId(processId: string): Promise<Tracking | null> {
    try {
      const res = await api.get(`/tracking/process/${processId}`);

      if (!res.data) return null;
      return res.data;

    } catch (error: any) {
      const axiosErr = error as AxiosError;

      if (axiosErr.response?.status === 404) {
        return null;
      }

      throw handleApiError(error, "Error obteniendo seguimiento por processId");
    }
  },

  // ---------------------------------------------------------
  // Actualizar
  // ---------------------------------------------------------
  async update(id: number, data: UpdateTrackingDto): Promise<Tracking> {
    try {
      const res = await api.put(`/tracking/${id}`, data);
      return res.data;
    } catch (error) {
      throw handleApiError(error, "Error actualizando seguimiento");
    }
  },

  // ---------------------------------------------------------
  // Eliminar
  // ---------------------------------------------------------
  async delete(id: number): Promise<void> {
    try {
      await api.delete(`/tracking/${id}`);
    } catch (error) {
      throw handleApiError(error, "Error eliminando seguimiento");
    }
  },

  // ---------------------------------------------------------
  // Alternar favorito
  // ---------------------------------------------------------
  async toggleFavorite(id: number): Promise<Tracking> {
    try {
      const res = await api.put(`/tracking/${id}/favorite`);
      return res.data;
    } catch (error) {
      throw handleApiError(error, "Error alternando favorito");
    }
  },
};

// ---------------------------------------------------------
// Helper para manejar errores Axios
// ---------------------------------------------------------
function handleApiError(error: unknown, defaultMessage: string): Error {
  const err = error as AxiosError;

  const message =
    (err.response?.data as any)?.message ||
    err.response?.statusText ||
    err.message ||
    defaultMessage;

  return new Error(message);
}
