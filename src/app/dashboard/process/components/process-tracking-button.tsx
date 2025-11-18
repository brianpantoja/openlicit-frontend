// src/app/dashboard/process/components/process-tracking-button.tsx
'use client';

import { useState } from 'react';
import { Star, Bookmark, BookmarkCheck, Loader2 } from 'lucide-react';
import { useTracking } from '@/shared/hooks/use-tracking';
import { Button } from '@/shared/ui/button';
import { Textarea } from '@/shared/ui/textarea';
import { ProcesoResponse } from '@/core/types/process';
import { TrackingStatus } from '@/core/types/tracking';

interface ProcessTrackingButtonProps {
  process: ProcesoResponse;
}

export const ProcessTrackingButton = ({ process }: ProcessTrackingButtonProps) => {
  const [showNotesModal, setShowNotesModal] = useState(false);
  const { 
    tracking, 
    notes, 
    setNotes, 
    createTracking, 
    deleteTracking, 
    toggleFavorite,
    isCreating, 
    isDeleting, 
    isTogglingFavorite,
    createTrackingMutation 
  } = useTracking(process.processId);

  const handleStartTracking = (): void => {
    if (tracking) {
      // Si ya está siguiendo, eliminar
      console.log('🗑️ [UI] Eliminando seguimiento existente:', tracking.id);
      deleteTracking(tracking.id);
    } else {
      // Si no está siguiendo, mostrar modal para notas
      console.log('📝 [UI] Iniciando nuevo seguimiento para:', process.processId);
      setShowNotesModal(true);
    }
  };

  const handleConfirmTracking = (): void => {
    if (!process.processId) {
      console.error('❌ [UI] Process ID is required');
      alert('Error: ID de proceso no disponible');
      return;
    }

    console.log('🎯 [UI] Confirmando seguimiento para:', {
      processId: process.processId,
      processTitle: process.title,
      notes: notes
    });

    // Crear el DTO con los datos requeridos - CORREGIDO el tipo de status
    const createTrackingDto = {
      processId: process.processId,
      personalNotes: notes,
      isFavorite: false,
      status: TrackingStatus.ACTIVE // ✅ Usamos el enum correctamente
    };

    console.log('📤 [UI] Enviando DTO:', createTrackingDto);
    
    createTracking(createTrackingDto, {
      onSuccess: (data) => {
        console.log('✅ [UI] Seguimiento creado EXITOSAMENTE:', data);
        setShowNotesModal(false);
        setNotes('');
      },
      onError: (error) => {
        console.error('❌ [UI] Error en la creación:', error);
        // El error ya se maneja en el hook, pero podemos hacer algo adicional aquí si needed
      }
    });
  };

  const handleToggleFavorite = (e: React.MouseEvent): void => {
    e.stopPropagation();
    if (tracking) {
      console.log('⭐ [UI] Alternando favorito para:', tracking.id);
      toggleFavorite(tracking.id);
    }
  };

  const handleCancelTracking = (): void => {
    console.log('🚫 [UI] Cancelando creación de seguimiento');
    setShowNotesModal(false);
    setNotes('');
  };

  const isTracking = Boolean(tracking);

  return (
    <>
      <div className="flex items-center gap-1">
        {/* Botón de favorito (solo visible si está siguiendo) */}
        {isTracking && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleToggleFavorite}
            disabled={isTogglingFavorite}
            className="p-1 h-8 w-8"
            type="button"
          >
            {isTogglingFavorite ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Star
                className={`h-4 w-4 ${
                  tracking?.isFavorite 
                    ? 'fill-yellow-400 text-yellow-400' 
                    : 'text-gray-400'
                }`}
              />
            )}
          </Button>
        )}

        {/* Botón principal de seguimiento */}
        <Button
          variant={isTracking ? "secondary" : "primary"}
          size="sm"
          onClick={handleStartTracking}
          disabled={isCreating || isDeleting}
          className="flex items-center gap-2"
          type="button"
        >
          {isCreating || isDeleting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : isTracking ? (
            <>
              <BookmarkCheck className="h-4 w-4" />
              Siguiendo
            </>
          ) : (
            <>
              <Bookmark className="h-4 w-4" />
              Seguir
            </>
          )}
        </Button>
      </div>

      {/* Modal para agregar notas */}
      {showNotesModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-[90vw]">
            <h3 className="text-lg font-semibold mb-4">Agregar seguimiento</h3>
            <p className="text-sm text-gray-600 mb-4">
              ¿Deseas agregar alguna nota personal para este proceso?
            </p>
            
            <Textarea
              placeholder="Notas personales (opcional)..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mb-4"
              rows={4}
            />
            
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={handleCancelTracking}
                type="button"
                disabled={isCreating}
              >
                Cancelar
              </Button>
              <Button
                onClick={handleConfirmTracking}
                disabled={isCreating}
                type="button"
              >
                {isCreating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Creando...
                  </>
                ) : (
                  'Comenzar a seguir'
                )}
              </Button>
            </div>

            {/* Debug info - CORREGIDO: usar process global, no el prop */}
            {typeof window !== 'undefined' && window.location.hostname === 'localhost' && (
              <div className="mt-4 p-2 bg-gray-100 rounded text-xs">
                <p><strong>Debug:</strong> {process.processId}</p>
                <p>Estado: {createTrackingMutation.status}</p>
                {createTrackingMutation.error && (
                  <p className="text-red-600">Error: {createTrackingMutation.error.message}</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
