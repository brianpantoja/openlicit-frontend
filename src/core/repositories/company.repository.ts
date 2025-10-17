import { CompanyService } from '@/core/services/company.service';
import { Company } from '@/core/types/company';

export const CompanyRepository = {
  // 🔹 Obtener empresa del usuario logueado
  getCompany: async (): Promise<Company | null> => {
    try {
      const data = await CompanyService.getCompany();
      return data;
    } catch (error) {
      console.error("Error en getCompany:", error);
      return null;
    }
  },

  // 🔹 Crear empresa
  createCompany: async (payload: Company): Promise<Company> => {
    try {
      const data = await CompanyService.createCompany(payload);
      return data;
    } catch (error) {
      console.error("Error en createCompany:", error);
      throw error;
    }
  },

  // 🔹 Actualizar montos de la empresa
  updateCompany: async (payload: { minContractValue: number; maxContractValue: number }): Promise<Company> => {
    try {
      const data = await CompanyService.updateCompany(payload);
      return data;
    } catch (error) {
      console.error("Error en updateCompany:", error);
      throw error;
    }
  },
};
