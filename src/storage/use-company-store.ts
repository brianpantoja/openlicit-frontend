// src/storage/useCompanyStore.ts
import { create } from "zustand";
import { api } from "@/core/api/axios";
import { Company, CompanyDocuments, CompanySector } from "@/core/types/company";

interface CompanyStore {
  company: Company | null;
  isLoading: boolean;
  error: string | null;
  setCompany: (company: Company) => void;
  updateCompany: (data: Partial<Company>) => Promise<void>;
  updateDocuments: (documents: {
    // Documentos Legales
    legalDocument1?: File | null;
    legalDocument2?: File | null;
    legalDocument3?: File | null;
    
    // Documentos Financieros
    financialDocument1?: File | null;
    financialDocument2?: File | null;
    financialDocument3?: File | null;
    
    // Documentos Técnicos
    technicalDocument1?: File | null;
    technicalDocument2?: File | null;
    technicalDocument3?: File | null;
  }) => Promise<void>;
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

  updateDocuments: async (documents) => {
    set({ error: null });
    try {
      const formData = new FormData();

      // ✅ AGREGAR ARCHIVOS SOLO SI NO SON NULL
      if (documents.legalDocument1) {
        formData.append('legalDocument1', documents.legalDocument1);
      }
      if (documents.legalDocument2) {
        formData.append('legalDocument2', documents.legalDocument2);
      }
      if (documents.legalDocument3) {
        formData.append('legalDocument3', documents.legalDocument3);
      }
      
      if (documents.financialDocument1) {
        formData.append('financialDocument1', documents.financialDocument1);
      }
      if (documents.financialDocument2) {
        formData.append('financialDocument2', documents.financialDocument2);
      }
      if (documents.financialDocument3) {
        formData.append('financialDocument3', documents.financialDocument3);
      }
      
      if (documents.technicalDocument1) {
        formData.append('technicalDocument1', documents.technicalDocument1);
      }
      if (documents.technicalDocument2) {
        formData.append('technicalDocument2', documents.technicalDocument2);
      }
      if (documents.technicalDocument3) {
        formData.append('technicalDocument3', documents.technicalDocument3);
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
}));
