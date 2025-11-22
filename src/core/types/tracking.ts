// src/core/types/tracking.ts 
export enum TrackingStatus {
  ACTIVE = 'active',
  FINISHED = 'finished',
  ARCHIVED = 'archived'
}

// Interface para los datos del proceso cacheados
export interface ProcessData {
  processId: string;
  reference?: string;
  title?: string;
  description?: string;
  entity?: string;
  region?: string;
  basePrice?: number;
  publicationDate?: string | Date;
  offerReceptionDate?: string | Date;
  estimatedOpeningDate?: string | Date;
  contractingMode?: string;
  
  entityNit?: string;
  entityCity?: string;
  entityOrder?: string;
  phase?: string;
  duration?: number;
  durationUnit?: string;
  contractType?: string;
  procedureState?: string;
  adjudicated?: boolean;
  adjudicatedValue?: number;
  adjudicatedDate?: string;
  providersWithOffers?: number;
  visualizations?: number;
  lotsNumber?: number;
  
  status?: {
    id: number;
    name: string;
  };
  processType?: {
    id: number;
    name: string;
  };
  unspsc?: {
    code: string;
    description: string;
  };
  secopLink?: string; // 
}

export interface Tracking {
  id: number;
  userId: number;
  processId: string;
  processData?: ProcessData;
  isFavorite: boolean;
  personalNotes?: string;
  status: TrackingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTrackingDto {
  processId: string;
  isFavorite?: boolean;
  personalNotes?: string;
  status?: TrackingStatus;
}

export interface UpdateTrackingDto {
  isFavorite?: boolean;
  personalNotes?: string;
  status?: TrackingStatus;
}

export interface TrackingQueryDto {
  status?: TrackingStatus;
  isFavorite?: string;
  page?: string;
  limit?: string;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

export interface TrackingResponse {
  data: Tracking[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
