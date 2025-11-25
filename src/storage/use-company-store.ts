// src/storage/use-company-store.ts
import { create } from "zustand";
import { api } from "@/core/api/axios";
import { Company } from "@/core/types/company";
import {
  checkCompanyCompletion,
  CompanyCompletionInfo,
} from "@/shared/utilities/company-completion.utils";

// Tipo mejorado para errores de Axios
interface AxiosError {
  response?: {
    status?: number;
    data?: {
      message?: string;
      error?: string;
    };
  };
  message?: string;
}

interface CompanyStore {
  company: Company | null;
  isLoading: boolean;
  error: string | null;
  isCompanyComplete: boolean;
  completionInfo: CompanyCompletionInfo;
  setCompany: (company: Company) => void;
  updateCompany: (
    data: Partial<Company> & {
      proponentType?: "natural" | "juridica";
      documentsChecklist?: Record<string, boolean>;
    }
  ) => Promise<void>;
  updateDocuments: (documents: {
    legalDocument1?: File | null;
    legalDocument2?: File | null;
    legalDocument3?: File | null;
    financialDocument1?: File | null;
    financialDocument2?: File | null;
    financialDocument3?: File | null;
    technicalDocument1?: File | null;
    technicalDocument2?: File | null;
    technicalDocument3?: File | null;
    experienceCertificates?: File | null;
    financialStatements?: File | null;
    taxCertificates?: File | null;
  }) => Promise<void>;
  loadCompany: () => Promise<void>;
  clearError: () => void;
  checkCompanyCompletion: (company: Company | null) => boolean;
}

export const useCompanyStore = create<CompanyStore>((set, get) => ({
  company: null,
  isLoading: false,
  error: null,
  isCompanyComplete: false,
  completionInfo: {
    isComplete: false,
    level: "basico",
    percentage: 0,
    missingFields: [],
  },

  setCompany: (company) => {
    const completionInfo = checkCompanyCompletion(company);
    set({
      company,
      isCompanyComplete: completionInfo.isComplete,
      completionInfo,
    });
  },

  clearError: () => set({ error: null }),

  loadCompany: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data: company } = await api.get("/company/me");
      const completionInfo = checkCompanyCompletion(company);
      set({
        company,
        isCompanyComplete: completionInfo.isComplete,
        completionInfo,
      });
    } catch (error: unknown) {
      const axiosError = error as AxiosError;
      if (axiosError.response?.status === 401) {
        set({ error: "No estás autenticado. Por favor inicia sesión." });
      } else if (axiosError.response?.status === 404) {
        const completionInfo = checkCompanyCompletion(null);
        set({
          company: null,
          isCompanyComplete: false,
          completionInfo,
        });
      } else {
        set({ error: "Error al cargar la información de la empresa" });
      }
    } finally {
      set({ isLoading: false });
    }
  },

  updateCompany: async (data) => {
    const currentCompany = get().company;
    set({ error: null, isLoading: true });

    try {
      let updatedCompany;

      const isTempCompany =
        !currentCompany?.id ||
        currentCompany.id.includes("temp-id") ||
        !currentCompany.companyName;

      const processedData = {
        ...data,
        unspscCodes: data.unspscCodes || [],
        contractSpecializations: data.contractSpecializations || [],
        operatingRegions: data.operatingRegions || [],
        proponentType: data.proponentType || "juridica",
        documentsChecklist: data.documentsChecklist || {},
      };

      if (isTempCompany) {
        const { data: newCompany } = await api.post("/company", processedData);
        updatedCompany = newCompany;
      } else {
        const { data: companyData } = await api.put("/company", processedData);
        updatedCompany = companyData;
      }
      const completionInfo = checkCompanyCompletion(updatedCompany);
      set({
        company: updatedCompany,
        isCompanyComplete: completionInfo.isComplete,
        completionInfo,
        isLoading: false,
      });

      return updatedCompany;
    } catch (error: unknown) {
      console.error("❌ Error completo:", error);

      const axiosError = error as AxiosError;

      let errorMessage = "Error al guardar la información de la empresa";

      if (axiosError.response?.status === 409) {
        // Error de NIT duplicado - mensaje más específico
        errorMessage =
          axiosError.response?.data?.message ||
          "El NIT ya está registrado en el sistema. Por favor verifica el número o contacta soporte si crees que es un error.";
      } else if (axiosError.response?.status === 401) {
        errorMessage = "Sesión expirada. Por favor inicia sesión nuevamente.";
      } else if (axiosError.response?.data?.message) {
        errorMessage = axiosError.response.data.message;
      } else if (axiosError.message) {
        errorMessage = axiosError.message;
      }

      console.error("📋 Detalles del error:", {
        status: axiosError.response?.status,
        data: axiosError.response?.data,
        message: axiosError.message,
      });

      const currentCompletionInfo = checkCompanyCompletion(currentCompany);
      set({
        error: errorMessage,
        isLoading: false,
        company: currentCompany,
        isCompanyComplete: currentCompletionInfo.isComplete,
        completionInfo: currentCompletionInfo,
      });
      throw new Error(errorMessage);
    }
  },

  updateDocuments: async (documents) => {
    set({ error: null, isLoading: true });
    try {
      const formData = new FormData();

      // Agregar archivos solo si no son null
      Object.entries(documents).forEach(([key, file]) => {
        if (file) {
          formData.append(key, file);
        }
      });

      const { data: updatedDocuments } = await api.put(
        "/company/documents",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      set((state) => {
        const updatedCompany = state.company
          ? {
              ...state.company,
              documents: {
                ...state.company.documents,
                ...updatedDocuments.data,
              },
            }
          : null;

        const completionInfo = checkCompanyCompletion(updatedCompany);
        return {
          company: updatedCompany,
          isCompanyComplete: completionInfo.isComplete,
          completionInfo,
          isLoading: false,
        };
      });
    } catch (error: unknown) {
      const axiosError = error as AxiosError;
      console.error("❌ Error al guardar documentos:", error);

      let errorMessage = "Error al guardar los documentos";
      if (axiosError.response?.status === 401) {
        errorMessage = "Sesión expirada. Por favor inicia sesión nuevamente.";
      } else if (axiosError.response?.data?.message) {
        errorMessage = axiosError.response.data.message;
      }

      const currentCompany = get().company;
      const currentCompletionInfo = checkCompanyCompletion(currentCompany);

      set({
        error: errorMessage,
        isLoading: false,
        company: currentCompany,
        isCompanyComplete: currentCompletionInfo.isComplete,
        completionInfo: currentCompletionInfo,
      });
      throw error;
    }
  },

  checkCompanyCompletion: (company) =>
    checkCompanyCompletion(company).isComplete,
}));
