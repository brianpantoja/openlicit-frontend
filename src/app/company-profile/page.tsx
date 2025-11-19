"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Building,
  MapPin,
  Briefcase,
  Award,
  Calendar,
  Users,
  DollarSign,
  Target,
  Globe,
  FileCheck,
} from "lucide-react";

import { useCompanyStore } from "@/storage/use-company-store";
import { useAuthStore } from "@/storage/auth.store";

import { Card, CardContent } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import { ROUTES } from "@/shared/constants/routes";

const formatDate = (d?: string | Date | null) => {
  if (!d) return "-";
  const dateObj = d instanceof Date ? d : new Date(d);
  return isNaN(dateObj.getTime()) ? "-" : dateObj.toLocaleDateString();
};

const formatNumber = (value?: number) => {
  if (!value && value !== 0) return "-";
  return new Intl.NumberFormat("es-CO").format(value);
};

const formatCurrency = (value?: number) => {
  if (!value && value !== 0) return "-";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export default function CompanyProfilePage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { company, loadCompany, isLoading } = useCompanyStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.replace("/login");
      return;
    }

    const initializeData = async () => {
      try {
        await loadCompany();
      } catch (error) {
        console.error("Error cargando empresa:", error);
      } finally {
        setLoading(false);
      }
    };

    initializeData();
  }, [user, router, loadCompany]);

  useEffect(() => {
    if (!isLoading && !loading) {
      if (!company || !company.id || company.id.includes("temp-id")) {
        router.replace("/company-register");
      }
    }
  }, [company, isLoading, loading, router]);

  if (!user || isLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-900 mx-auto"></div>
          <p className="mt-4 text-foreground">
            Cargando información de la empresa...
          </p>
        </div>
      </div>
    );
  }

  if (!company || !company.id || company.id.includes("temp-id")) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            Redirigiendo al registro de empresa...
          </p>
          <Button
            onClick={() => router.push("/company-register")}
            className="bg-[#014452] hover:bg-[#03636a] text-white"
          >
            Ir al registro ahora
          </Button>
        </div>
      </div>
    );
  }

  const hasUnspscCodes = !!company.unspscCodes;
  const hasContractSpecializations =
    company.contractSpecializations &&
    company.contractSpecializations.length > 0;
  const hasOperatingRegions =
    company.operatingRegions && company.operatingRegions.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-r from-[#014452] to-teal-800 shadow-sm border-b border-teal-700">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link
              href={ROUTES.DASHBOARD}
              className="flex items-center gap-2 text-teal-100 hover:text-white transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Volver al dashboard</span>
            </Link>

            <div className="flex-1 text-center mx-8">
              <h1 className="text-3xl font-bold text-white">
                Perfil de Empresa
              </h1>
              <p className="text-teal-100 mt-1">
                Revisa y gestiona la información de tu empresa registrada
              </p>
            </div>

            <div className="text-right whitespace-nowrap">
              <div className="flex items-center gap-3 mb-2">
                <div className="text-right">
                  <p className="text-sm text-teal-100">Usuario:</p>
                  <p className="text-sm font-medium text-white">
                    {user?.email || user?.name || "Usuario"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <Card className="bg-white/95 backdrop-blur-sm border border-gray-200 shadow-xl">
          <CardContent className="p-8">
            <section className="mb-8">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <Building className="h-6 w-6 text-[#014452]" />
                  <div>
                    <h2 className="text-xl font-semibold text-[#014452]">
                      Información General
                    </h2>
                    <p className="text-gray-500 text-sm">
                      Datos básicos, ubicación y sector económico
                    </p>
                  </div>
                </div>
                <Link href="/company-register">
                  <Button className="bg-[#014452] hover:bg-[#03636a] text-white">
                    Editar Información
                  </Button>
                </Link>
              </div>

              <div className="mb-6">
                <h3 className="font-medium text-gray-700 mb-4 text-lg">
                  Datos Básicos
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      label: "Nombre de la Empresa",
                      value: company.companyName,
                    },
                    { label: "NIT", value: company.nit },
                    { label: "Tipo de Empresa", value: company.companyType },
                    {
                      label: "Fecha de Constitución",
                      value: formatDate(company.constitutionDate),
                    },
                    {
                      label: "Correo Empresarial",
                      value: company.companyEmail,
                    },
                    { label: "Teléfono", value: company.phone },
                    {
                      label: "Representante Legal",
                      value: company.legalManager,
                    },
                  ].map((field, index) => (
                    <div key={index} className="space-y-2">
                      <Label className="font-medium text-gray-700 text-sm">
                        {field.label}
                      </Label>
                      <Input
                        disabled
                        value={field.value || "-"}
                        className="bg-gray-50 border-gray-200 text-gray-800 h-10"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {(company.constitutionDate ||
                company.yearsOfExperience ||
                company.previousContractsCount) && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Award className="h-5 w-5 text-[#014452]" />
                    <h3 className="font-medium text-gray-700 text-lg">
                      Experiencia de la Empresa
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label className="font-medium text-gray-700 text-sm">
                        Fecha de Constitución
                      </Label>
                      <div className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-800">
                          {formatDate(company.constitutionDate)}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="font-medium text-gray-700 text-sm">
                        Años de Experiencia
                      </Label>
                      <div className="flex items-center gap-2 p-2 bg-blue-50 rounded border border-blue-200">
                        <Award className="h-4 w-4 text-blue-600" />
                        <span className="text-blue-800 font-medium">
                          {company.yearsOfExperience !== undefined &&
                          company.yearsOfExperience > 0
                            ? `${company.yearsOfExperience} ${
                                company.yearsOfExperience === 1 ? "año" : "años"
                              }`
                            : "Empresa nueva"}
                        </span>
                      </div>
                    </div>
                    {company.previousContractsCount !== undefined && (
                      <div className="space-y-2">
                        <Label className="font-medium text-gray-700 text-sm">
                          Contratos Previos
                        </Label>
                        <div className="flex items-center gap-2 p-2 bg-green-50 rounded border border-green-200">
                          <FileCheck className="h-4 w-4 text-green-600" />
                          <span className="text-green-800 font-medium">
                            {formatNumber(company.previousContractsCount)}{" "}
                            contratos
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  {company.yearsOfExperience !== undefined &&
                    company.yearsOfExperience > 0 && (
                      <div className="mt-3 p-3 bg-teal-50 border border-teal-200 rounded-md">
                        <p className="text-teal-800 text-sm">
                          Su empresa cuenta con{" "}
                          <strong>
                            {company.yearsOfExperience}{" "}
                            {company.yearsOfExperience === 1 ? "año" : "años"}
                          </strong>{" "}
                          de experiencia en el mercado.
                          {company.previousContractsCount &&
                            company.previousContractsCount > 0 && (
                              <>
                                {" "}
                                Ha ejecutado{" "}
                                <strong>
                                  {formatNumber(company.previousContractsCount)}{" "}
                                  contratos
                                </strong>{" "}
                                previamente.
                              </>
                            )}
                        </p>
                      </div>
                    )}
                </div>
              )}

              {(company.employeeCount ||
                company.financialCapacity ||
                company.annualRevenue ||
                company.maxContractValue) && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="h-5 w-5 text-[#014452]" />
                    <h3 className="font-medium text-gray-700 text-lg">
                      Capacidad Empresarial
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {company.employeeCount !== undefined && (
                      <div className="space-y-2">
                        <Label className="font-medium text-gray-700 text-sm">
                          Número de Empleados
                        </Label>
                        <div className="flex items-center gap-2 p-2 bg-purple-50 rounded border border-purple-200">
                          <Users className="h-4 w-4 text-purple-600" />
                          <span className="text-purple-800 font-medium">
                            {formatNumber(company.employeeCount)} empleados
                          </span>
                        </div>
                      </div>
                    )}
                    {company.financialCapacity !== undefined && (
                      <div className="space-y-2">
                        <Label className="font-medium text-gray-700 text-sm">
                          Capacidad Financiera
                        </Label>
                        <div className="flex items-center gap-2 p-2 bg-amber-50 rounded border border-amber-200">
                          <DollarSign className="h-4 w-4 text-amber-600" />
                          <span className="text-amber-800 font-medium">
                            {formatCurrency(company.financialCapacity)}
                          </span>
                        </div>
                      </div>
                    )}
                    {company.annualRevenue !== undefined && (
                      <div className="space-y-2">
                        <Label className="font-medium text-gray-700 text-sm">
                          Ingresos Anuales
                        </Label>
                        <div className="flex items-center gap-2 p-2 bg-emerald-50 rounded border border-emerald-200">
                          <DollarSign className="h-4 w-4 text-emerald-600" />
                          <span className="text-emerald-800 font-medium">
                            {formatCurrency(company.annualRevenue)}
                          </span>
                        </div>
                      </div>
                    )}
                    {company.maxContractValue !== undefined && (
                      <div className="space-y-2">
                        <Label className="font-medium text-gray-700 text-sm">
                          Valor Máximo de Contrato
                        </Label>
                        <div className="flex items-center gap-2 p-2 bg-red-50 rounded border border-red-200">
                          <Target className="h-4 w-4 text-red-600" />
                          <span className="text-red-800 font-medium">
                            {formatCurrency(company.maxContractValue)}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {(hasUnspscCodes ||
                hasContractSpecializations ||
                hasOperatingRegions) && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="h-5 w-5 text-[#014452]" />
                    <h3 className="font-medium text-gray-700 text-lg">
                      Especializaciones y Alcance
                    </h3>
                  </div>

                  {company.unspscCodes && (
                    <div className="mb-4">
                      <Label className="font-medium text-gray-700 text-sm mb-2 block">
                        Código UNSPSC Principal
                      </Label>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-cyan-100 text-cyan-800 rounded-full text-sm font-medium">
                          {company.unspscCodes}
                        </span>
                      </div>
                    </div>
                  )}

                  {hasContractSpecializations && (
                    <div className="mb-4">
                      <Label className="font-medium text-gray-700 text-sm mb-2 block">
                        Especializaciones de Contrato
                      </Label>
                      <div className="flex flex-wrap gap-2">
                        {company.contractSpecializations!.map(
                          (specialization, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium"
                            >
                              {specialization}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {hasOperatingRegions && (
                    <div>
                      <Label className="font-medium text-gray-700 text-sm mb-2 block">
                        Regiones de Operación
                      </Label>
                      <div className="flex flex-wrap gap-2">
                        {company.operatingRegions!.map((region, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium flex items-center gap-1"
                          >
                            <Globe className="h-3 w-3" />
                            {region}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {(company.department || company.municipality) && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="h-5 w-5 text-[#014452]" />
                    <h3 className="font-medium text-gray-700 text-lg">
                      Ubicación
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { label: "Departamento", value: company.department },
                      { label: "Municipio", value: company.municipality },
                    ].map((field, index) => (
                      <div key={index} className="space-y-2">
                        <Label className="font-medium text-gray-700 text-sm">
                          {field.label}
                        </Label>
                        <Input
                          disabled
                          value={field.value || "-"}
                          className="bg-gray-50 border-gray-200 text-gray-800 h-10"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {company.sector && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Briefcase className="h-5 w-5 text-[#014452]" />
                    <h3 className="font-medium text-gray-700 text-lg">
                      Sector Económico
                    </h3>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-start gap-3 p-3 bg-white rounded border">
                      <div className="w-3 h-3 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0"></div>
                      <div>
                        <p className="font-medium text-gray-800">
                          {company.sector}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>

            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-800 text-sm text-center">
                Para modificar cualquier información de tu empresa, haz clic en
                -Editar- en la sección correspondiente.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
