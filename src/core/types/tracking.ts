// src/core/types/tracking.ts
export interface TrackedProcess {
  id: string;
  processId: string;
  userId: string;
  title: string;
  entity: string;
  reference: string;
  region: string;
  basePrice?: number;
  publicationDate?: Date;
  status?: string;
  processType?: string;
  secopLink: string;
  notes?: string;
  isFavorite: boolean;
  folderId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProcessFolder {
  id: string;
  name: string;
  description?: string;
  userId: string;
  color?: string;
  icon?: string;
  createdAt: Date;
  processCount: number;
}

export interface TrackProcessRequest {
  processId: string;
  title: string;
  entity: string;
  reference: string;
  region: string;
  basePrice?: number;
  publicationDate?: Date;
  status?: string;
  processType?: string;
  secopLink: string;
  notes?: string;
  folderId?: string;
}
