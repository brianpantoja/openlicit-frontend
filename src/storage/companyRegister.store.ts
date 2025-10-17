import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { CompanyFormData } from "@/shared/components/forms/companySchema";

type PartialCompany = Partial<CompanyFormData>;

interface CompanyRegisterState {
  step: number;
  data: PartialCompany;
  setStep: (step: number) => void;
  setData: (data: PartialCompany) => void;
  reset: () => void;
}

export const useCompanyRegisterStore = create<CompanyRegisterState>()(
  devtools(
    persist(
      (set) => ({
        step: 1,
        data: {},
        setStep: (step) => set({ step }),
        setData: (newData) =>
          set((state) => ({
            data: { ...state.data, ...newData },
          })),
        reset: () => set({ step: 1, data: {} }),
      }),
      { name: "company-register-store" } // nombre de la clave en localStorage
    )
  )
);
