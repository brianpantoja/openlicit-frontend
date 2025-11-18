// src/shared/hooks/use-tracking.ts
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trackingService } from "@/core/services/tracking.service";
import { CreateTrackingDto, UpdateTrackingDto, TrackingResponse } from "@/core/types/tracking";
import { useState } from "react";

export const useTracking = (processId?: string) => {
  const queryClient = useQueryClient();
  const [notes, setNotes] = useState("");

  // Query para obtener tracking por processId (SOLO si hay processId)
const trackingQuery = useQuery({
  queryKey: ["tracking", processId],
  queryFn: async () => {
    if (!processId) {
      console.log('🔄 [HOOK] No processId provided, skipping tracking query');
      return null;
    }
    console.log('🔍 [HOOK] Buscando tracking para processId:', processId);
    try {
      const result = await trackingService.getTrackingByProcessId(processId);
      console.log('📭 [HOOK] Resultado de búsqueda:', result);
      return result;
    } catch (error) {
      console.error('❌ [HOOK] Error buscando tracking:', error);
      return null;
    }
  },
  enabled: !!processId,
});

  // Query para obtener todos los trackings
  const trackingsQuery = useQuery<TrackingResponse, Error>({
    queryKey: ["trackings"],
    queryFn: () => {
      console.log("🔄 [HOOK] Iniciando fetch de trackings...");
      return trackingService.getTrackings();
    },
  });

  // Mutation para crear tracking CON MANEJO DE ERRORES
  const createTrackingMutation = useMutation({
    mutationFn: (createTrackingDto: CreateTrackingDto) => {
      console.log('🚀 [HOOK] Ejecutando createTracking:', createTrackingDto);
      return trackingService.createTracking(createTrackingDto);
    },
    onSuccess: (data) => {
      console.log('✅ [HOOK] Seguimiento creado exitosamente:', data);
      
      // Invalidar solo las queries necesarias
      if (data.processId) {
        queryClient.invalidateQueries({ queryKey: ["tracking", data.processId] });
      }
      queryClient.invalidateQueries({ queryKey: ["trackings"] });
      
      setNotes("");
    },
    onError: (error: Error) => {
      console.error('❌ [HOOK] Error creando seguimiento:', error);
      // Aquí puedes agregar una notificación al usuario
      alert(`Error al crear seguimiento: ${error.message}`);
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
      console.log('✅ [HOOK] Seguimiento actualizado:', data);
      
      if (data.processId) {
        queryClient.invalidateQueries({ queryKey: ["tracking", data.processId] });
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
      console.log('✅ [HOOK] Seguimiento eliminado');
      queryClient.invalidateQueries({ queryKey: ["trackings"] });
    },
    onError: (error: Error) => {
      console.error("❌ [HOOK] Error deleting tracking:", error);
      alert(`Error al eliminar seguimiento: ${error.message}`);
    },
  });

  // Mutation para alternar favorito
  const toggleFavoriteMutation = useMutation({
    mutationFn: (id: number) => trackingService.toggleFavorite(id),
    onSuccess: (data) => {
      console.log('✅ [HOOK] Favorito actualizado:', data);
      
      if (data.processId) {
        queryClient.invalidateQueries({ queryKey: ["tracking", data.processId] });
      }
      queryClient.invalidateQueries({ queryKey: ["trackings"] });
    },
    onError: (error: Error) => {
      console.error("❌ [HOOK] Error toggling favorite:", error);
      alert(`Error al actualizar favorito: ${error.message}`);
    },
  });

  return {
    // Estado
    tracking: trackingQuery.data,
    trackings: trackingsQuery.data?.data || [],
    notes,

    // Actions
    setNotes,
    createTracking: createTrackingMutation.mutate,
    updateTracking: updateTrackingMutation.mutate,
    deleteTracking: deleteTrackingMutation.mutate,
    toggleFavorite: toggleFavoriteMutation.mutate,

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
