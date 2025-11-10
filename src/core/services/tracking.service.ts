// src/core/services/tracking.service.ts
import { TrackedProcess, ProcessFolder, TrackProcessRequest } from '@/core/types/tracking';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const trackingService = {
  // Seguir un proceso
  async trackProcess(request: TrackProcessRequest): Promise<TrackedProcess> {
    const response = await fetch(`${API_BASE_URL}/tracking/processes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error('Error al seguir el proceso');
    }

    return response.json();
  },

  // Dejar de seguir un proceso
  async untrackProcess(processId: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/tracking/processes/${processId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Error al dejar de seguir el proceso');
    }
  },

  // Obtener procesos seguidos
  async getTrackedProcesses(folderId?: string): Promise<TrackedProcess[]> {
    const url = folderId 
      ? `${API_BASE_URL}/tracking/processes?folderId=${folderId}`
      : `${API_BASE_URL}/tracking/processes`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Error al obtener procesos seguidos');
    }
    return response.json();
  },

  // Marcar/desmarcar como favorito
  async toggleFavorite(processId: string): Promise<TrackedProcess> {
    const response = await fetch(`${API_BASE_URL}/tracking/processes/${processId}/favorite`, {
      method: 'PATCH',
    });

    if (!response.ok) {
      throw new Error('Error al actualizar favorito');
    }
    return response.json();
  },

  // Actualizar notas
  async updateNotes(processId: string, notes: string): Promise<TrackedProcess> {
    const response = await fetch(`${API_BASE_URL}/tracking/processes/${processId}/notes`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ notes }),
    });

    if (!response.ok) {
      throw new Error('Error al actualizar notas');
    }
    return response.json();
  },

  // Gestión de carpetas
  async createFolder(name: string, description?: string): Promise<ProcessFolder> {
    const response = await fetch(`${API_BASE_URL}/tracking/folders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, description }),
    });

    if (!response.ok) {
      throw new Error('Error al crear carpeta');
    }
    return response.json();
  },

  async getFolders(): Promise<ProcessFolder[]> {
    const response = await fetch(`${API_BASE_URL}/tracking/folders`);
    if (!response.ok) {
      throw new Error('Error al obtener carpetas');
    }
    return response.json();
  },

  async deleteFolder(folderId: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/tracking/folders/${folderId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Error al eliminar carpeta');
    }
  },

  // Mover proceso a carpeta
  async moveToFolder(processId: string, folderId: string): Promise<TrackedProcess> {
    const response = await fetch(`${API_BASE_URL}/tracking/processes/${processId}/folder`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ folderId }),
    });

    if (!response.ok) {
      throw new Error('Error al mover proceso');
    }
    return response.json();
  },
};
