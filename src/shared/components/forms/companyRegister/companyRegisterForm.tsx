'use client';

import { useEffect, useState } from "react";
import { useForm, Controller, SubmitHandler, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { z } from "zod";

import { useCompanyRegisterStore } from "@/storage/companyRegister.store";
import { GetCompanyUseCase } from "@/core/usecases/company.usecase";
import { useAuthGuard } from "@/shared/hooks/useAuthGuard";

import { Card, CardContent } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Button } from "@/shared/ui/button";

// ----------------------
// Helper fechas
// ----------------------
const formatDate = (d?: string | Date | null) => {
  if (!d) return "-";
  const dateObj = d instanceof Date ? d : new Date(d);
  return isNaN(dateObj.getTime()) ? "-" : dateObj.toLocaleDateString();
};

// ----------------------
// Schema montos
// ----------------------
const amountsSchema = z
  .object({
    minContractValue: z.coerce.number().min(0, "Debe ser mayor o igual a 0"),
    maxContractValue: z.coerce.number().min(0, "Debe ser mayor o igual a 0"),
  })
  .refine((data) => data.maxContractValue >= data.minContractValue, {
    message: "El máximo no puede ser menor al mínimo",
    path: ["maxContractValue"],
  });

type AmountsFormData = z.infer<typeof amountsSchema>;

export default function RegisterCompanyForm() {
  const router = useRouter();
  const { user } = useAuthGuard();
  const { data, setData } = useCompanyRegisterStore();
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  // 🔹 redirigir al login si no hay usuario
  useEffect(() => {
    if (user === null) {
      router.replace("/login");
    } else if (user) {
      setLoading(false);
    }
  }, [user, router]);

  // ----------------------
  // Traer empresa si existe
  // ----------------------
  useEffect(() => {
    const fetchCompany = async () => {
      const company = await GetCompanyUseCase.execute();
      if (company?.nit) {
        setData({
          ...company,
          fechaConstitucion: company.fechaConstitucion ? new Date(company.fechaConstitucion) : undefined,
          digitoVerificacion: company.digitoVerificacion ?? undefined,
        });
        router.replace("/company-profile");
        return;
      }
      setLoading(false);
    };

    if (!data.nit) fetchCompany();
    else setLoading(false);
  }, [data, setData, router]);

  const form = useForm<AmountsFormData>({
    resolver: zodResolver(amountsSchema) as any,
    defaultValues: {
      minContractValue: data?.minContractValue ?? 0,
      maxContractValue: data?.maxContractValue ?? 0,
    },
  });

  const onSubmit: SubmitHandler<AmountsFormData> = (values) => {
    setData(values);
    setIsEditing(false);
  };

  const handleSkipToDashboard = () => {
    router.push("/dashboard");
  };

  // 🔹 loader mientras se valida usuario y empresa
  if (user === undefined || loading) return <p className="text-center mt-10">Cargando...</p>;
  if (!user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-3xl bg-cyan-50/60 backdrop-blur-md shadow-xl border border-cyan-100 rounded-2xl">
        <CardContent className="p-8">
          <h1 className="text-2xl font-bold text-[#014452] mb-6 text-center">Perfil de Empresa</h1>

          {/* 🔹 Botón para saltar al Dashboard */}
          <div className="flex justify-center mb-8">
            <Button
              type="button"
              variant="outline"
              onClick={handleSkipToDashboard}
              className="text-[#014452] border-[#014452] hover:bg-[#014452] hover:text-white transition-colors"
            >
              Ir al Dashboard
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-6 mb-6 text-gray-800">
            <p><strong>NIT:</strong> {data.nit}</p>
            <p><strong>Nombre Comercial:</strong> {data.name}</p>
            <p><strong>Razón Social:</strong> {data.razonSocial}</p>
            <p><strong>Departamento:</strong> {data.department}</p>
            <p><strong>Municipio:</strong> {data.municipality}</p>
            <p><strong>Ciudad:</strong> {data.city}</p>
            <p><strong>Tipo Empresa:</strong> {data.tipoEmpresa}</p>
            <p><strong>Sector:</strong> {data.sector}</p>
            <p><strong>Fecha Constitución:</strong> {formatDate(data.fechaConstitucion)}</p>
            <p><strong>Valor Mínimo de Contratos:</strong> {data.minContractValue}</p>
            <p><strong>Valor Máximo de Contratos:</strong> {data.maxContractValue}</p>
          </div>

          <hr className="border-cyan-200 mb-6" />

          {isEditing && (
            <FormProvider {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mb-6">
                <h2 className="text-lg font-semibold text-[#014452] mb-2">Editar montos</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Monto mínimo</Label>
                    <div className="flex">
                      <Button
                        type="button"
                        onClick={() =>
                          form.setValue(
                            "minContractValue",
                            Math.max(0, form.getValues("minContractValue") - 1000000)
                          )
                        }
                        className="px-3 py-1 border rounded-l-md bg-gray-200"
                      >
                        -
                      </Button>
                      <Controller
                        name="minContractValue"
                        control={form.control}
                        render={({ field }) => (
                          <Input
                            {...field}
                            type="text"
                            value={`$ ${field.value.toLocaleString()}`}
                            onChange={(e) =>
                              field.onChange(Number(e.target.value.replace(/\D/g, "")))
                            }
                            className="text-center border-t border-b border-gray-300 flex-1"
                          />
                        )}
                      />
                      <Button
                        type="button"
                        onClick={() =>
                          form.setValue(
                            "minContractValue",
                            form.getValues("minContractValue") + 1000000
                          )
                        }
                        className="px-3 py-1 border rounded-r-md bg-gray-200"
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label>Monto máximo</Label>
                    <div className="flex">
                      <Button
                        type="button"
                        onClick={() =>
                          form.setValue(
                            "maxContractValue",
                            Math.max(
                              form.getValues("minContractValue"),
                              form.getValues("maxContractValue") - 1000000
                            )
                          )
                        }
                        className="px-3 py-1 border rounded-l-md bg-gray-200"
                      >
                        -
                      </Button>
                      <Controller
                        name="maxContractValue"
                        control={form.control}
                        render={({ field }) => (
                          <Input
                            {...field}
                            type="text"
                            value={`$ ${field.value.toLocaleString()}`}
                            onChange={(e) =>
                              field.onChange(Number(e.target.value.replace(/\D/g, "")))
                            }
                            className="text-center border-t border-b border-gray-300 flex-1"
                          />
                        )}
                      />
                      <Button
                        type="button"
                        onClick={() =>
                          form.setValue(
                            "maxContractValue",
                            form.getValues("maxContractValue") + 1000000
                          )
                        }
                        className="px-3 py-1 border rounded-r-md bg-gray-200"
                      >
                        +
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="secondary" onClick={() => setIsEditing(false)}>
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    className="bg-[#014452] hover:bg-[#03636a] text-white"
                  >
                    Guardar
                  </Button>
                </div>
              </form>
            </FormProvider>
          )}

          {!isEditing && (
            <div className="flex justify-end gap-3">
              <Button
                className="bg-[#014452] hover:bg-[#03636a] text-white"
                onClick={() => setIsEditing(true)}
              >
                Editar montos
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
