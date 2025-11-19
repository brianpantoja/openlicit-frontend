// src/storage/use-company-store.ts - VERSIÓN CORREGIDA
import { create } from "zustand";
import { api } from "@/core/api/axios";
import { Company } from "@/core/types/company";

// Tipo para errores de Axios
interface AxiosError {
  response?: {
    status?: number;
    data?: {
      message?: string;
    };
  };
  message?: string;
}

interface CompanyStore {
  company: Company | null;
  isLoading: boolean;
  error: string | null;
  isCompanyComplete: boolean;
  setCompany: (company: Company) => void;
  updateCompany: (data: Partial<Company>) => Promise<void>;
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
  }) => Promise<void>;
  loadCompany: () => Promise<void>;
  clearError: () => void;
  checkCompanyCompletion: (company: Company | null) => boolean;
}

// Función para verificar si la información de la empresa está completa
const checkCompanyCompletion = (company: Company | null): boolean => {
  if (!company) return false;

  const requiredFields = [
    "companyName",
    "nit",
    "companyType",
    "constitutionDate",
    "companyEmail",
    "phone",
    "legalManager",
    "department",
    "municipality",
    "sector",
  ];

  return requiredFields.every((field) => {
    const value = company[field as keyof Company];
    return value != null && value !== "" && value !== undefined;
  });
};

// ✅ CORREGIDO: Exportación correcta
export const useCompanyStore = create<CompanyStore>((set, get) => ({
  company: null,
  isLoading: false,
  error: null,
  isCompanyComplete: false,

  setCompany: (company) =>
    set({
      company,
      isCompanyComplete: checkCompanyCompletion(company),
    }),

  clearError: () => set({ error: null }),

  loadCompany: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data: company } = await api.get("/company/me");
      console.log("Compañía cargada:", company);
      set({
        company,
        isCompanyComplete: checkCompanyCompletion(company),
      });
    } catch (error: unknown) {
      const axiosError = error as AxiosError;
      if (axiosError.response?.status === 401) {
        set({ error: "No estás autenticado. Por favor inicia sesión." });
      } else if (axiosError.response?.status === 404) {
        console.log("No se encontró compañía");
        set({
          company: null,
          isCompanyComplete: false,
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

      console.log("📤 Enviando datos al backend:", JSON.stringify(data, null, 2));
      console.log("🔍 Es compañía temporal?", isTempCompany);

      if (isTempCompany) {
        console.log("🆕 Creando nueva compañía");
        const { data: newCompany } = await api.post("/company", data);
        updatedCompany = newCompany;
      } else {
        console.log("📝 Actualizando compañía existente");
        const { data: companyData } = await api.put("/company", data);
        updatedCompany = companyData;
      }

      console.log("✅ Compañía guardada:", updatedCompany);

      set({
        company: updatedCompany,
        isCompanyComplete: checkCompanyCompletion(updatedCompany),
        isLoading: false,
      });
    } catch (error: unknown) {
      console.error("❌ Error completo:", error);

      const axiosError = error as AxiosError;
      console.error("📋 Detalles del error:", {
        status: axiosError.response?.status,
        data: axiosError.response?.data,
        message: axiosError.message,
      });

      if (axiosError.response?.status === 401) {
        set({
          error: "Sesión expirada. Por favor inicia sesión nuevamente.",
          isLoading: false,
        });
      } else {
        set({
          error: "Error al guardar la información de la empresa",
          isLoading: false,
        });
      }
      throw error;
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

      console.log("Documentos actualizados:", updatedDocuments);

      set((state) => {
        const updatedCompany = state.company
          ? {
              ...state.company,
              documents: updatedDocuments.data, // ✅ CORREGIDO: Acceder a .data
            }
          : null;

        return {
          company: updatedCompany,
          isCompanyComplete: checkCompanyCompletion(updatedCompany),
          isLoading: false,
        };
      });
    } catch (error: unknown) {
      const axiosError = error as AxiosError;
      console.error("Error al guardar documentos:", error);

      if (axiosError.response?.status === 401) {
        set({
          error: "Sesión expirada. Por favor inicia sesión nuevamente.",
          isLoading: false,
        });
      } else {
        set({ error: "Error al guardar los documentos", isLoading: false });
      }
      throw error;
    }
  },

  checkCompanyCompletion: (company) => checkCompanyCompletion(company),
}));
