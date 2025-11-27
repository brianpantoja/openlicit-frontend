// src/shared/hooks/use-tracking.ts
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trackingService } from "@/core/services/tracking.service";
import {
  CreateTrackingDto,
  UpdateTrackingDto,
  TrackingResponse,
} from "@/core/types/tracking";
import { useState } from "react";

// Interface para props extendidas 
interface UseTrackingProps {
  processId?: string;
  limit?: number;
}

export const useTracking = ({
  processId,
  limit = 1000,
}: UseTrackingProps = {}) => {
  const queryClient = useQueryClient();
  const [notes, setNotes] = useState("");
  const [pagination, setPagination] = useState({
    page: 1,
    limit: limit,
  });

  // Query para obtener tracking por processId
  const trackingQuery = useQuery({
    queryKey: ["tracking", processId],
    queryFn: async () => {
      if (!processId) return null;

      try {
        const result = await trackingService.getTrackingByProcessId(processId);
        return result;
      } catch (error) {
        console.error("❌ [HOOK] Error buscando tracking:", error);
        if (
          error instanceof Error &&
          (error.message.includes("404") ||
            error.message.includes("Unexpected end of JSON input"))
        ) {
          return null;
        }
        throw error;
      }
    },
    enabled: !!processId,
  });

  // Query para obtener todos los trackings
  const trackingsQuery = useQuery<TrackingResponse, Error>({
    queryKey: ["trackings", pagination],
    queryFn: () => {
      return trackingService.getTrackings({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(), 
      });
    },
  });

  // Función para cambiar de página
  const handlePageChange = (newPage: number) => {
    setPagination(prev => ({
      ...prev,
      page: newPage,
    }));
  };

  // Mutation para crear tracking
  const createTrackingMutation = useMutation({
    mutationFn: (createTrackingDto: CreateTrackingDto) => {
      return trackingService.createTracking(createTrackingDto);
    },
    onSuccess: (data) => {
      if (data.processId) {
        queryClient.invalidateQueries({
          queryKey: ["tracking", data.processId],
        });
      }
      queryClient.invalidateQueries({ queryKey: ["trackings"] });
    },
    onError: (error: Error) => {
      console.error("❌ [HOOK] Error creando seguimiento:", error);
    },
  });

  // Mutation para actualizar tracking
  const updateTrackingMutation = useMutation({
    mutationFn: ({
      id,
      updateDto,
    }: {
      id: number;
      updateDto: UpdateTrackingDto;
    }) => trackingService.updateTracking(id, updateDto),
    onSuccess: (data) => {
      if (data.processId) {
        queryClient.invalidateQueries({
          queryKey: ["tracking", data.processId],
        });
      }
      queryClient.invalidateQueries({ queryKey: ["trackings"] });
    },
    onError: (error: Error) => {
      console.error("❌ [HOOK] Error updating tracking:", error);
      alert(`Error al actualizar seguimiento: ${error.message}`);
    },
  });

  // Mutation para eliminar tracking
  const deleteTrackingMutation = useMutation({
    mutationFn: (id: number) => trackingService.deleteTracking(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trackings"] });
      queryClient.invalidateQueries({ queryKey: ["tracking", processId] });
    },
    onError: (error: Error) => {
      console.error("❌ [HOOK] Error deleting tracking:", error);
    },
  });

  // Mutation para alternar favorito
  const toggleFavoriteMutation = useMutation({
    mutationFn: (id: number) => {
      return trackingService.toggleFavorite(id);
    },
    onSuccess: (data) => {
      if (data?.processId) {
        queryClient.invalidateQueries({
          queryKey: ["tracking", data.processId],
        });
      }
      queryClient.invalidateQueries({ queryKey: ["trackings"] });
    },
    onError: () => {},
  });

  return {
    // Estado
    tracking: trackingQuery.data,
    trackings: trackingsQuery.data?.data || [],
    pagination: {
      page: pagination.page,
      limit: pagination.limit,
      total: trackingsQuery.data?.total || 0,
      totalPages: trackingsQuery.data?.totalPages || 0,
    },
    notes,

    // Actions
    setNotes,
    createTracking: createTrackingMutation.mutate,
    updateTracking: updateTrackingMutation.mutate,
    deleteTracking: deleteTrackingMutation.mutate,
    toggleFavorite: toggleFavoriteMutation.mutate,
    handlePageChange,

    // Loading states
    isLoading: trackingQuery.isLoading,
    isCreating: createTrackingMutation.isPending,
    isUpdating: updateTrackingMutation.isPending,
    isDeleting: deleteTrackingMutation.isPending,
    isTogglingFavorite: toggleFavoriteMutation.isPending,

    // Error states
    error: trackingQuery.error || createTrackingMutation.error,

    // Query info
    trackingQuery,
    trackingsQuery,

    // Mutation objects para acceso directo
    createTrackingMutation,
    updateTrackingMutation,
    deleteTrackingMutation,
    toggleFavoriteMutation,
  };
};
