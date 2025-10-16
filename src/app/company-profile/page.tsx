'use client';

import { useEffect, useState } from "react";
import { useForm, SubmitHandler, FormProvider, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { z } from "zod";

import DashboardLayout from "@/app/dashboard/layout";
import { useCompanyRegisterStore } from "@/storage/companyRegister.store";
import { GetCompanyUseCase, UpdateCompanyUseCase } from "@/core/usecases/company.usecase";

import { Card, CardContent } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";

import { useAuthGuard } from "@/shared/hooks/useAuthGuard"; // 🔹 nuestro hook

// ----------------------
// Helper fechas
// ----------------------
const formatDate = (d?: string | Date | null) => {
  if (!d) return "-";
  const dateObj = d instanceof Date ? d : new Date(d);
  return isNaN(dateObj.getTime()) ? "-" : dateObj.toLocaleDateString();
};

// ----------------------
// Schema para montos
// ----------------------
const amountsSchema = z
  .object({
    minContractValue: z.coerce.number().min(0, "El valor mínimo no puede ser negativo"),
    maxContractValue: z.coerce.number().min(0, "El valor máximo no puede ser negativo"),
  })
  .refine((data) => data.maxContractValue >= data.minContractValue, {
    message: "El máximo no puede ser menor al mínimo",
    path: ["maxContractValue"],
  });

type AmountsFormData = z.infer<typeof amountsSchema>;

export default function CompanyProfilePage() {
  const router = useRouter();
  const { user } = useAuthGuard(); // 🔹 protección y loader automática

  const { data, setData } = useCompanyRegisterStore();
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  // 🔹 loader mientras validamos usuario
  useEffect(() => {
    if (user === null) {
      router.replace("/login");
    }
  }, [user, router]);

  // ----------------------
  // Cargar empresa del backend si no está en el store
  // ----------------------
  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const company = await GetCompanyUseCase.execute();

        if (!company?.id) {
          router.replace("/company-register");
          return;
        }

        setData({
          nit: company.nit,
          name: company.name,
          razonSocial: company.razonSocial ?? undefined,
          municipality: company.municipality ?? "-",
          city: company.city ?? "-",
          tipoEmpresa: company.tipoEmpresa ?? undefined,
          sector: company.sector,
          fechaConstitucion: company.fechaConstitucion
            ? new Date(company.fechaConstitucion)
            : undefined,
          minContractValue: company.minContractValue ?? 0,
          maxContractValue: company.maxContractValue ?? 0,
          digitoVerificacion: company.digitoVerificacion ?? undefined,
        });

      } catch (error) {
        console.error("Error cargando empresa:", error);
        router.replace("/company-register");
      } finally {
        setLoading(false);
      }
    };

    if (!data?.nit) fetchCompany();
    else setLoading(false);
  }, [data, router, setData]);

  // ----------------------
  // Formulario de montos
  // ----------------------
  const form = useForm<AmountsFormData>({
    resolver: zodResolver(amountsSchema) as any,
    defaultValues: {
      minContractValue: data?.minContractValue ?? 0,
      maxContractValue: data?.maxContractValue ?? 0,
    },
  });

  const onSubmit: SubmitHandler<AmountsFormData> = async (values) => {
    try {
      const updated = await UpdateCompanyUseCase.execute(values);
      setData({
        ...data,
        minContractValue: updated.minContractValue ?? values.minContractValue,
        maxContractValue: updated.maxContractValue ?? values.maxContractValue,
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Error actualizando montos:", error);
      alert("No se pudieron actualizar los montos. Intenta de nuevo.");
    }
  };

  // 🔹 loader mientras se valida usuario
  if (user === undefined || loading) return <p className="text-center mt-10">Cargando empresa...</p>;
  if (!user) return null; // mientras router.replace redirige

  // ... aquí seguiría tu return normal con el DashboardLayout

  return (
    <DashboardLayout>
      <div className="flex justify-center mt-8">
        <Card className="w-full max-w-3xl bg-cyan-50/70 border border-cyan-100 rounded-2xl shadow-lg">
          <CardContent className="p-8">
            {/* ---------------------- */}
            {/* Encabezado */}
            {/* ---------------------- */}
            <h1 className="text-2xl font-bold text-[#014452] text-center mb-1">
              Perfil empresa
            </h1>
            <p className="text-center text-gray-600 mb-8">
              Antes de continuar, revisa o actualiza los datos de tu empresa.
            </p>

            {/* ---------------------- */}
            {/* Sección de información general */}
            {/* ---------------------- */}
            <h2 className="text-lg font-semibold text-[#014452] border-b border-cyan-200 pb-2 mb-4">
              Información general
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-800">
              <div>
                <Label className="font-semibold">NIT</Label>
                <Input disabled value={data.nit || ""} className="bg-cyan-100 border-cyan-200 text-gray-700" />
              </div>

              <div>
                <Label className="font-semibold">Nombre Comercial</Label>
                <Input disabled value={data.name || ""} className="bg-cyan-100 border-cyan-200 text-gray-700" />
              </div>

              <div>
                <Label className="font-semibold">Razón Social</Label>
                <Input disabled value={data.razonSocial || ""} className="bg-cyan-100 border-cyan-200 text-gray-700" />
              </div>

              <div>
                <Label className="font-semibold">Municipio</Label>
                <Input disabled value={data.municipality || ""} className="bg-cyan-100 border-cyan-200 text-gray-700" />
              </div>

              <div>
                <Label className="font-semibold">Ciudad</Label>
                <Input disabled value={data.city || ""} className="bg-cyan-100 border-cyan-200 text-gray-700" />
              </div>

              <div>
                <Label className="font-semibold">Tipo de Empresa</Label>
                <Input disabled value={data.tipoEmpresa || ""} className="bg-cyan-100 border-cyan-200 text-gray-700" />
              </div>

              <div>
                <Label className="font-semibold">Sector</Label>
                <Input disabled value={data.sector || ""} className="bg-cyan-100 border-cyan-200 text-gray-700" />
              </div>

              <div>
                <Label className="font-semibold">Fecha de Constitución</Label>
                <Input disabled value={formatDate(data.fechaConstitucion)} className="bg-cyan-100 border-cyan-200 text-gray-700" />
              </div>
            </div>

            <hr className="border-cyan-200 my-8" />

            {/* ---------------------- */}
            {/* Sección de montos */}
            {/* ---------------------- */}
            {isEditing ? (
              <FormProvider {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <h2 className="text-lg font-semibold text-[#014452] mb-2">Editar montos</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {["minContractValue", "maxContractValue"].map((fieldName) => (
                      <div key={fieldName}>
                        <Label>
                          {fieldName === "minContractValue" ? "Monto mínimo de contrato" : "Monto máximo de contrato"}
                        </Label>
                        <div className="flex">
                          <Button
                            type="button"
                            onClick={() => {
                              const current = form.getValues(fieldName as keyof AmountsFormData);
                              form.setValue(fieldName as keyof AmountsFormData, Math.max(0, current - 1000000));
                            }}
                            className="px-3 py-1 border rounded-l-md bg-cyan-100 text-[#014452]"
                          >
                            -
                          </Button>
                          <Controller
                            name={fieldName as keyof AmountsFormData}
                            control={form.control}
                            render={({ field }) => (
                              <Input
                                {...field}
                                type="text"
                                value={`$ ${field.value.toLocaleString()}`}
                                onChange={(e) => field.onChange(Number(e.target.value.replace(/\D/g, "")))}
                                className="text-center border-t border-b border-cyan-200 flex-1"
                              />
                            )}
                          />
                          <Button
                            type="button"
                            onClick={() => {
                              const current = form.getValues(fieldName as keyof AmountsFormData);
                              form.setValue(fieldName as keyof AmountsFormData, current + 1000000);
                            }}
                            className="px-3 py-1 border rounded-r-md bg-cyan-100 text-[#014452]"
                          >
                            +
                          </Button>
                        </div>
                        {form.formState.errors[fieldName as keyof AmountsFormData] && (
                          <p className="text-red-500 text-sm mt-1">
                            {form.formState.errors[fieldName as keyof AmountsFormData]?.message}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <Button
                      variant="secondary"
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="bg-gray-200 text-gray-700"
                    >
                      Cancelar
                    </Button>
                    <Button type="submit" className="bg-[#014452] hover:bg-[#03636a] text-white">
                      Guardar y continuar
                    </Button>
                  </div>
                </form>
              </FormProvider>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-800 mb-8">
                  <div>
                    <Label className="font-semibold">Valor mínimo de contrato</Label>
                    <Input disabled value={`$ ${data.minContractValue?.toLocaleString()}`} className="bg-cyan-100 border-cyan-200 text-gray-700" />
                  </div>

                  <div>
                    <Label className="font-semibold">Valor máximo de contrato</Label>
                    <Input disabled value={`$ ${data.maxContractValue?.toLocaleString()}`} className="bg-cyan-100 border-cyan-200 text-gray-700" />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    onClick={() => setIsEditing(true)}
                    className="bg-[#014452] hover:bg-[#03636a] text-white"
                  >
                    Editar montos
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
