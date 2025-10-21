// src/storage/useCompanyStore.ts
import { create } from "zustand";
import { api } from "@/core/api/axios";
import { Company, CompanyLocation, CompanyDocuments, CompanySector } from "@/core/types/company";

interface CompanyStore {
  company: Company | null;
  isLoading: boolean;
  error: string | null;
  setCompany: (company: Company) => void;
  updateCompany: (data: Partial<Company>) => Promise<void>;
  updateLocation: (data: CompanyLocation) => Promise<void>;
  updateDocuments: (documents: {
    rutFile?: File;
    camaraComercioFile?: File;
    cedulaRepresentanteFile?: File;
  }) => Promise<void>;
  updateSectors: (data: CompanySector[]) => Promise<void>;
  loadCompany: () => Promise<void>;
  clearError: () => void;
}

export const useCompanyStore = create<CompanyStore>((set, get) => ({
  company: null,
  isLoading: false,
  error: null,

  setCompany: (company) => set({ company }),

  clearError: () => set({ error: null }),

  loadCompany: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data: company } = await api.get('/company/me');
      set({ company });
    } catch (error: any) {
      if (error.response?.status === 401) {
        set({ error: 'No estás autenticado. Por favor inicia sesión.' });
      } else if (error.response?.status === 404) {
        set({ company: null });
      } else {
        set({ error: 'Error al cargar la información de la empresa' });
      }
    } finally {
      set({ isLoading: false });
    }
  },

  updateCompany: async (data) => {
    const currentCompany = get().company;
    set({ error: null });
    
    try {
      if (!currentCompany?.id || currentCompany.id.includes('temp-id')) {
        const { data: newCompany } = await api.post('/company', data);
        set({ company: newCompany });
      } else {
        const { data: updatedCompany } = await api.put('/company', data);
        set({ company: updatedCompany });
      }
    } catch (error: any) {
      if (error.response?.status === 401) {
        set({ error: 'Sesión expirada. Por favor inicia sesión nuevamente.' });
      } else {
        set({ error: 'Error al guardar la información de la empresa' });
      }
      throw error;
    }
  },

  updateLocation: async (data) => {
    set({ error: null });
    try {
      const { data: updatedLocation } = await api.put('/company/location', data);
      set(state => ({ 
        company: state.company ? { ...state.company, location: updatedLocation } : null 
      }));
    } catch (error: any) {
      if (error.response?.status === 401) {
        set({ error: 'Sesión expirada. Por favor inicia sesión nuevamente.' });
      } else {
        set({ error: 'Error al guardar la ubicación' });
      }
      throw error;
    }
  },

  updateDocuments: async (documents: {
    rutFile?: File;
    camaraComercioFile?: File;
    cedulaRepresentanteFile?: File;
  }) => {
    set({ error: null });
    try {
      const formData = new FormData();
      
      // ✅ AGREGAR ARCHIVOS CON NOMBRES DE CAMPO ESPECÍFICOS
      if (documents.rutFile) {
        formData.append('rutFile', documents.rutFile);
      }
      if (documents.camaraComercioFile) {
        formData.append('camaraComercioFile', documents.camaraComercioFile);
      }
      if (documents.cedulaRepresentanteFile) {
        formData.append('cedulaRepresentanteFile', documents.cedulaRepresentanteFile);
      }

      // ✅ SUBIDA CON CAMPOS ESPECÍFICOS
      const { data: updatedDocuments } = await api.put('/company/documents', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      set(state => ({
        company: state.company ? { ...state.company, documents: updatedDocuments } : null
      }));
    } catch (error: any) {
      if (error.response?.status === 401) {
        set({ error: 'Sesión expirada. Por favor inicia sesión nuevamente.' });
      } else {
        set({ error: 'Error al guardar los documentos' });
      }
      throw error;
    }
  },

  updateSectors: async (data) => {
    set({ error: null });
    try {
      const { data: updatedSectors } = await api.put('/company/sectors', data);
      set(state => ({
        company: state.company ? { ...state.company, sectors: updatedSectors } : null
      }));
    } catch (error: any) {
      if (error.response?.status === 401) {
        set({ error: 'Sesión expirada. Por favor inicia sesión nuevamente.' });
      } else {
        set({ error: 'Error al guardar los sectores' });
      }
      throw error;
    }
  },
}));