'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Building } from "lucide-react";

import { useCompanyStore } from "@/storage/useCompanyStore";
import { useAuthStore } from "@/storage/auth.store";

import { Card, CardContent } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import { ROUTES } from '@/shared/constants/routes';

// ----------------------
// Helper fechas
// ----------------------
const formatDate = (d?: string | Date | null) => {
  if (!d) return "-";
  const dateObj = d instanceof Date ? d : new Date(d);
  return isNaN(dateObj.getTime()) ? "-" : dateObj.toLocaleDateString();
};

export default function CompanyProfilePage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { company, loadCompany, isLoading } = useCompanyStore();
  const [loading, setLoading] = useState(true);

  // 🔹 Verificar autenticación y cargar empresa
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

  // 🔹 Redirigir si no hay empresa registrada (después de cargar)
  useEffect(() => {
    if (!isLoading && !loading) {
      if (!company || !company.id || company.id.includes('temp-id')) {
        router.replace("/company-register");
      }
    }
  }, [company, isLoading, loading, router]);

  // 🔹 Loaders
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

  if (!company || !company.id || company.id.includes('temp-id')) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Redirigiendo al registro de empresa...</p>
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

  return (
    <div className="min-h-screen bg-background">
      {/* Header - Igual al company-register */}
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

            {/* Información del usuario en lugar de progress bar */}
            <div className="text-right whitespace-nowrap">
              <div className="flex items-center gap-3 mb-2">
                <div className="text-right">
                  <p className="text-sm text-teal-100">Usuario:</p>
                  <p className="text-sm font-medium text-white">
                    {user?.email || user?.name || 'Usuario'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Tarjeta principal */}
        <Card className="bg-white/95 backdrop-blur-sm border border-gray-200 shadow-xl">
          <CardContent className="p-8">
            
            {/* Información General */}
            <section className="mb-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-[#014452]">Información General</h2>
                  <p className="text-gray-500 text-sm">Datos básicos de tu empresa</p>
                </div>
                <Link href="/company-register">
                  <Button className="bg-[#014452] hover:bg-[#03636a] text-white">
                    Editar Información
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: "NIT", value: company.nit },
                  { label: "Tipo de Empresa", value: company.tipoEmpresa },
                  { label: "Fecha de Constitución", value: formatDate(company.fechaConstitucion) },
                  { label: "Correo Empresarial", value: company.correoEmpresarial },
                  { label: "Teléfono", value: company.telefono },
                  { label: "Representante Legal", value: company.representanteLegal },
                ].map((field, index) => (
                  <div key={index} className="space-y-2">
                    <Label className="font-medium text-gray-700 text-sm">{field.label}</Label>
                    <Input 
                      disabled 
                      value={field.value || "-"} 
                      className="bg-gray-50 border-gray-200 text-gray-800 h-10"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Ubicación */}
            {company.location && (
              <section className="mb-8">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-[#014452]">Ubicación y Ámbito</h2>
                    <p className="text-gray-500 text-sm">Ubicación y rangos de contratación</p>
                  </div>
                  <Link href="/company-register">
                    <Button variant="outline" className="border-[#014452] text-[#014452] hover:bg-[#014452] hover:text-white">
                      Editar Ubicación
                    </Button>
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: "Departamento", value: company.location.departamento },
                    { label: "Municipio", value: company.location.municipio },
                    { label: "Cuantía Mínima", value: `$ ${(company.location.minCuantia || 0).toLocaleString()}` },
                    { label: "Cuantía Máxima", value: `$ ${(company.location.maxCuantia || 0).toLocaleString()}` },
                  ].map((field, index) => (
                    <div key={index} className="space-y-2">
                      <Label className="font-medium text-gray-700 text-sm">{field.label}</Label>
                      <Input 
                        disabled 
                        value={field.value || "-"} 
                        className="bg-gray-50 border-gray-200 text-gray-800 h-10"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Sectores Económicos */}
            {company.sectors && company.sectors.length > 0 && (
              <section className="mb-8">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-[#014452]">Sectores Económicos</h2>
                    <p className="text-gray-500 text-sm">Actividades de tu empresa</p>
                  </div>
                  <Link href="/company-register">
                    <Button variant="outline" className="border-[#014452] text-[#014452] hover:bg-[#014452] hover:text-white">
                      Editar Sectores
                    </Button>
                  </Link>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {company.sectors.map((sector, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-white rounded border">
                        <div className="w-3 h-3 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0"></div>
                        <div>
                          <p className="font-medium text-gray-800">{sector.sector}</p>
                          {sector.subsector && (
                            <p className="text-sm text-gray-600">{sector.subsector}</p>
                          )}
                          {sector.actividad && (
                            <p className="text-sm text-gray-500">{sector.actividad}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Documentos */}
            {company.documents && (
              <section>
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-[#014452]">Documentos Legales</h2>
                    <p className="text-gray-500 text-sm">Documentos requeridos de tu empresa</p>
                  </div>
                  <Link href="/company-register">
                    <Button variant="outline" className="border-[#014452] text-[#014452] hover:bg-[#014452] hover:text-white">
                      Editar Documentos
                    </Button>
                  </Link>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="space-y-3">
                    {[
                      { label: "RUT", completed: !!company.documents.rutUrl },
                      { label: "Cámara de Comercio", completed: !!company.documents.camaraComercioUrl },
                      { label: "Cédula Representante", completed: !!company.documents.cedulaRepresentanteUrl },
                    ].map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-white rounded border">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${doc.completed ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                          <span className="font-medium text-gray-800">{doc.label}</span>
                        </div>
                        <span className={`text-sm font-medium ${doc.completed ? 'text-green-600' : 'text-gray-500'}`}>
                          {doc.completed ? 'Completado' : 'Pendiente'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Nota informativa - Igual al diseño solicitado */}
            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-800 text-sm text-center">
                💡 <strong>Nota:</strong> Para modificar cualquier información de tu empresa, 
                haz clic en "Editar" en la sección correspondiente.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}