// src/shared/hooks/use-tracking.ts
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trackingService } from "@/core/services/tracking.service";
import {
  CreateTrackingDto,
  UpdateTrackingDto,
  TrackingResponse,
  ProcessData,
} from "@/core/types/tracking";
import { useState, useMemo, useEffect } from "react";
import { ProcessEvaluator } from "@/shared/utilities/process-evaluator";
import { useCompanyStore } from "@/storage/use-company-store";

// Interface para props extendidas
interface UseTrackingProps {
  processId?: string;
  processData?: ProcessData; // Permitir pasar datos del proceso directamente
}

export const useTracking = ({
  processId,
  processData,
}: UseTrackingProps = {}) => {
  const queryClient = useQueryClient();
  const [notes, setNotes] = useState("");
  const { company, loadCompany, isLoading: companyLoading } = useCompanyStore();

  // Cargar datos de la empresa al montar el hook
  useEffect(() => {
    loadCompany();
  }, [loadCompany]);

  // Query para obtener tracking por processId (SOLO si hay processId)
  const trackingQuery = useQuery({
    queryKey: ["tracking", processId],
    queryFn: async () => {
      if (!processId) return null;

      console.log("🔍 [HOOK] Buscando tracking para processId:", processId);
      try {
        const result = await trackingService.getTrackingByProcessId(processId);
        console.log(
          "📭 [HOOK] Resultado:",
          result ? "Encontrado" : "No encontrado"
        );
        return result;
      } catch (error) {
        console.error("❌ [HOOK] Error buscando tracking:", error);
        // Para errores 404 o respuestas vacías, retornar null (no hay seguimiento)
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
    queryKey: ["trackings"],
    queryFn: () => {
      console.log("🔄 [HOOK] Iniciando fetch de trackings...");
      return trackingService.getTrackings();
    },
  });

  //  Funciona con o sin seguimiento
  const evaluation = useMemo(() => {
    // Prioridad 1: Usar processData pasado como prop (para procesos sin seguimiento)
    // Prioridad 2: Usar processData del tracking (para procesos con seguimiento)
    const dataToEvaluate = processData || trackingQuery.data?.processData;

    if (!dataToEvaluate) {
      console.log("⚠️ [HOOK] No hay datos del proceso para evaluar");
      return null;
    }

    // Si la empresa está cargando, retornar null por ahora
    if (companyLoading) {
      return null;
    }

    // Datos de demo para testing (usa datos reales cuando estén disponibles)
    const demoCompany = {
      id: "demo-company",
      companyName: "Mi Empresa SAS",
      nit: "123456789",
      companyType: "SAS",
      constitutionDate: "2020-01-15",
      companyEmail: "contacto@miempresa.com",
      phone: "3001234567",
      legalManager: "Juan Pérez",
      department: "Bogotá",
      municipality: "Bogotá",
      status: "Completado" as const,
      yearsOfExperience: 3,
      sector: "tecnología",
      documents: {
        financialDocument1Url: "estados-financieros.pdf",
        financialDocument2Url: "certificado-dian.pdf",
      },
    };

    console.log("🔍 [HOOK] Evaluando proceso:", {
      titulo: dataToEvaluate.title,
      conSeguimiento: !!trackingQuery.data,
      sinSeguimiento: !!processData,
    });

    // Usar datos reales de empresa si están disponibles, sino usar demo
    const companyToUse = company || demoCompany;

    return ProcessEvaluator.evaluateProcess(dataToEvaluate, companyToUse);
  }, [processData, trackingQuery.data, company, companyLoading]);

  // Mutation para crear tracking
const createTrackingMutation = useMutation({
  mutationFn: (createTrackingDto: CreateTrackingDto) => {
    console.log("🚀 [HOOK] Ejecutando createTracking:", createTrackingDto);
    return trackingService.createTracking(createTrackingDto);
  },
  onSuccess: (data) => {
    console.log("✅ [HOOK] Seguimiento creado exitosamente:", data);
    // Invalidar ambas queries para forzar refresco
    if (data.processId) {
      queryClient.invalidateQueries({ queryKey: ["tracking", data.processId] });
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
      console.log("✅ [HOOK] Seguimiento actualizado:", data);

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
  onSuccess: (_, id) => {
    console.log("✅ [HOOK] Seguimiento eliminado, ID:", id);
    // Invalidar ambas queries para forzar refresco
    queryClient.invalidateQueries({ queryKey: ["trackings"] });
    queryClient.invalidateQueries({ queryKey: ["tracking", processId] });
  },
  onError: (error: Error) => {
    console.error("❌ [HOOK] Error deleting tracking:", error);
  },
});

  // Mutation para alternar favorito con mejor manejo de errores
  const toggleFavoriteMutation = useMutation({
    mutationFn: (id: number) => {
      console.log("⭐ [HOOK] Alternando favorito para tracking ID:", id);
      return trackingService.toggleFavorite(id);
    },
    onSuccess: (data) => {
      console.log("✅ [HOOK] Favorito actualizado:", data);

      // Invalidar queries relevantes
      if (data?.processId) {
        queryClient.invalidateQueries({
          queryKey: ["tracking", data.processId],
        });
      }
      queryClient.invalidateQueries({ queryKey: ["trackings"] });
    },
    onError: (error: Error) => {
      console.error("❌ [HOOK] Error toggling favorite:", error);
      // No mostrar alerta aquí para evitar spam en clicks rápidos
      console.log("⚠️ [HOOK] Error silencioso en toggle favorite");
    },
  });

  return {
    // Estado
    tracking: trackingQuery.data,
    trackings: trackingsQuery.data?.data || [],
    notes,
    evaluation,

    // Actions
    setNotes,
    createTracking: createTrackingMutation.mutate,
    updateTracking: updateTrackingMutation.mutate,
    deleteTracking: deleteTrackingMutation.mutate,
    toggleFavorite: toggleFavoriteMutation.mutate,

    // Loading states
    isLoading: trackingQuery.isLoading || companyLoading,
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
