'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import RegisterCompanyForm from "@/shared/components/forms/companyRegister/companyRegisterForm";
import { GetCompanyUseCase } from "@/core/usecases/company.usecase";
import { useCompanyRegisterStore } from "@/storage/companyRegister.store";
import { useAuthGuard } from "@/shared/hooks/useAuthGuard";

export default function CompanyRegisterPage() {
  const router = useRouter();
  const { data, setData } = useCompanyRegisterStore();
  const [loading, setLoading] = useState(true);

  const { user } = useAuthGuard(); // 🔹 protección automática

  // 🔹 redirigir al login si no hay usuario
  useEffect(() => {
    if (user === null) {
      router.replace("/login");
    }
  }, [user, router]);

  useEffect(() => {
    const checkCompany = async () => {
      try {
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
      } catch (error) {
        console.error("Error obteniendo empresa:", error);
        setLoading(false);
      }
    };

    if (!data?.nit) checkCompany();
    else setLoading(false);
  }, [data, router, setData]);

  // 🔹 loader mientras se valida usuario o empresa
  if (user === undefined || loading) return <p className="text-center mt-10">Cargando...</p>;
  if (!user) return null; // mientras router.replace redirige

  // ... aquí seguiría tu return normal con <RegisterCompanyForm />

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <RegisterCompanyForm />
    </div>
  );
}
