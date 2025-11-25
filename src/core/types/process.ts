// src/types/proceso.ts
export interface SearchProcesoRequest {
  searchText?: string;
  unspscCode?: string;
  statusId?: number;
  processTypeId?: number;
  publicationDateFrom?: string;
  publicationDateTo?: string;
  offerReceptionDateFrom?: string;
  offerReceptionDateTo?: string;
  estimatedOpeningDateFrom?: string;
  estimatedOpeningDateTo?: string;
  basePriceMin?: number;
  basePriceMax?: number;
  region?: string;
  entityName?: string;
  processTitle?: string;
  processDescription?: string;
  page?: number;
  limit?: number;
}

export interface ProcesoResponse {
  processId: string;
  reference: string;
  title: string;
  description: string;
  publicationDate?: Date;
  offerReceptionDate?: Date;
  estimatedOpeningDate?: Date;
  region: string;
  entity: string;
  basePrice?: number;
  contractingMode: string;
  status?: { id: number; name: string };
  processType?: { id: number; name: string };
  unspsc?: { code: string; description: string };
  secopLink: string;
  entityNit?: string;
  entityCity?: string;
}

export interface SearchProcesoResponse {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  results: ProcesoResponse[];
}

export interface CatalogoItem {
  id: number;
  name: string;
  description?: string;
}
