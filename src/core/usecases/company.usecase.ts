import { CompanyRepository } from '@/core/repositories/company.repository';
import { Company } from '@/core/types/company';

// 🔹 Obtener la empresa del usuario logueado
export const GetCompanyUseCase = {
  execute: async (): Promise<Company | null> => {
    return CompanyRepository.getCompany();
  },
};

// 🔹 Crear empresa (aunque ahora solo hay una por usuario)
export const CreateCompanyUseCase = {
  execute: async (data: Company): Promise<Company> => {
    return CompanyRepository.createCompany(data);
  },
};

// 🔹 Actualizar montos de contrato
export const UpdateCompanyUseCase = {
  execute: async (data: { minContractValue: number; maxContractValue: number }): Promise<Company> => {
    return CompanyRepository.updateCompany(data);
  },
};
