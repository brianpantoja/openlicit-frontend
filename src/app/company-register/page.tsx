'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import RegisterCompanyForm from "@/shared/components/forms/companyRegister/companyRegisterForm";
import { GetCompanyUseCase } from "@/core/usecases/company.usecase";
import { useCompanyRegisterStore } from "@/storage/companyRegister.store";

export default function CompanyRegisterPage() {
  const router = useRouter();
  const { data, setData } = useCompanyRegisterStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkCompany = async () => {
      const company = await GetCompanyUseCase.execute();

      if (company?.nit) {
        // Usuario ya tiene empresa → redirige al perfil
        setData({
          ...company,
          digitoVerificacion: company.digitoVerificacion ?? undefined,
        });
        router.replace("/company-profile");
      } else {
        // No tiene empresa → se queda en el registro
        setLoading(false);
      }
    };

    if (!data?.nit) checkCompany();
    else setLoading(false);
  }, [data, router, setData]);

  if (loading) return <p className="text-center mt-10">Cargando...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <RegisterCompanyForm />
    </div>
  );
}
