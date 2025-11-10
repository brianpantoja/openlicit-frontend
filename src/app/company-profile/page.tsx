'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Building, FileText, MapPin, Briefcase } from "lucide-react";

import { useCompanyStore } from "@/storage/use-company-store";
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

// Helper para documentos
const hasDocumentsInCategory = (documents: any, category: string) => {
  if (!documents) return false;
  
  const categoryFields = {
    legal: ['legalDocument1Url', 'legalDocument2Url', 'legalDocument3Url'],
    financial: ['financialDocument1Url', 'financialDocument2Url', 'financialDocument3Url'],
    technical: ['technicalDocument1Url', 'technicalDocument2Url', 'technicalDocument3Url']
  };

  return categoryFields[category as keyof typeof categoryFields]?.some(
    field => documents[field]
  ) || false;
};

const getDocumentCount = (documents: any, category: string) => {
  if (!documents) return 0;
  
  const categoryFields = {
    legal: ['legalDocument1Url', 'legalDocument2Url', 'legalDocument3Url'],
    financial: ['financialDocument1Url', 'financialDocument2Url', 'financialDocument3Url'],
    technical: ['technicalDocument1Url', 'technicalDocument2Url', 'technicalDocument3Url']
  };

  return categoryFields[category as keyof typeof categoryFields]?.filter(
    field => documents[field]
  ).length || 0;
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
            
            {/* Información General (Expandida) */}
            <section className="mb-8">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <Building className="h-6 w-6 text-[#014452]" />
                  <div>
                    <h2 className="text-xl font-semibold text-[#014452]">Información General</h2>
                    <p className="text-gray-500 text-sm">Datos básicos, ubicación y sector económico</p>
                  </div>
                </div>
                <Link href="/company-register">
                  <Button className="bg-[#014452] hover:bg-[#03636a] text-white">
                    Editar Información
                  </Button>
                </Link>
              </div>

              {/* Datos Básicos */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-700 mb-4 text-lg">Datos Básicos</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: "Nombre de la Empresa", value: company.companyName },
                    { label: "NIT", value: company.nit },
                    { label: "Tipo de Empresa", value: company.companyType },
                    { label: "Fecha de Constitución", value: formatDate(company.constitutionDate) },
                    { label: "Correo Empresarial", value: company.companyEmail },
                    { label: "Teléfono", value: company.phone },
                    { label: "Representante Legal", value: company.legalManager },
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
              </div>

              {/* Ubicación */}
              {(company.department || company.municipality) && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="h-5 w-5 text-[#014452]" />
                    <h3 className="font-medium text-gray-700 text-lg">Ubicación</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { label: "Departamento", value: company.department },
                      { label: "Municipio", value: company.municipality },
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
                </div>
              )}

              {/* Sector Económico */}
              {company.sectors && company.sectors.length > 0 && company.sectors[0].sector && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Briefcase className="h-5 w-5 text-[#014452]" />
                    <h3 className="font-medium text-gray-700 text-lg">Sector Económico</h3>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-start gap-3 p-3 bg-white rounded border">
                      <div className="w-3 h-3 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0"></div>
                      <div>
                        <p className="font-medium text-gray-800">{company.sectors[0].sector}</p>
                        {company.sectors[0].subsector && (
                          <p className="text-sm text-gray-600 mt-1">{company.sectors[0].subsector}</p>
                        )}
                        {company.sectors[0].actividad && (
                          <p className="text-sm text-gray-500 mt-1">{company.sectors[0].actividad}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* Documentos (Nueva estructura con 3 categorías) */}
            {company.documents && (
              <section>
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-[#014452]" />
                    <div>
                      <h2 className="text-xl font-semibold text-[#014452]">Documentos</h2>
                      <p className="text-gray-500 text-sm">Documentos legales, financieros y técnicos</p>
                    </div>
                  </div>
                  <Link href="/company-register">
                    <Button variant="outline" className="border-[#014452] text-[#014452] hover:bg-[#014452] hover:text-white">
                      Editar Documentos
                    </Button>
                  </Link>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Documentos Legales */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-gray-800 text-lg">Legales</h3>
                      <div className="space-y-3">
                        {[
                          { label: "Documento Legal 1", completed: !!company.documents.legalDocument1Url },
                          { label: "Documento Legal 2", completed: !!company.documents.legalDocument2Url },
                          { label: "Documento Legal 3", completed: !!company.documents.legalDocument3Url },
                        ].map((doc, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-white rounded border">
                            <div className="flex items-center gap-3">
                              <div className={`w-2 h-2 rounded-full ${doc.completed ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                              <span className="text-sm text-gray-700">{doc.label}</span>
                            </div>
                            <span className={`text-xs font-medium ${doc.completed ? 'text-green-600' : 'text-gray-500'}`}>
                              {doc.completed ? '✓' : '○'}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="text-center">
                        <span className="text-xs text-gray-500">
                          {getDocumentCount(company.documents, 'legal')}/3 documentos
                        </span>
                      </div>
                    </div>

                    {/* Documentos Financieros */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-gray-800 text-lg">Financieros</h3>
                      <div className="space-y-3">
                        {[
                          { label: "Documento Financiero 1", completed: !!company.documents.financialDocument1Url },
                          { label: "Documento Financiero 2", completed: !!company.documents.financialDocument2Url },
                          { label: "Documento Financiero 3", completed: !!company.documents.financialDocument3Url },
                        ].map((doc, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-white rounded border">
                            <div className="flex items-center gap-3">
                              <div className={`w-2 h-2 rounded-full ${doc.completed ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                              <span className="text-sm text-gray-700">{doc.label}</span>
                            </div>
                            <span className={`text-xs font-medium ${doc.completed ? 'text-green-600' : 'text-gray-500'}`}>
                              {doc.completed ? '✓' : '○'}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="text-center">
                        <span className="text-xs text-gray-500">
                          {getDocumentCount(company.documents, 'financial')}/3 documentos
                        </span>
                      </div>
                    </div>

                    {/* Documentos Técnicos */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-gray-800 text-lg">Técnicos</h3>
                      <div className="space-y-3">
                        {[
                          { label: "Documento Técnico 1", completed: !!company.documents.technicalDocument1Url },
                          { label: "Documento Técnico 2", completed: !!company.documents.technicalDocument2Url },
                          { label: "Documento Técnico 3", completed: !!company.documents.technicalDocument3Url },
                        ].map((doc, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-white rounded border">
                            <div className="flex items-center gap-3">
                              <div className={`w-2 h-2 rounded-full ${doc.completed ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                              <span className="text-sm text-gray-700">{doc.label}</span>
                            </div>
                            <span className={`text-xs font-medium ${doc.completed ? 'text-green-600' : 'text-gray-500'}`}>
                              {doc.completed ? '✓' : '○'}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="text-center">
                        <span className="text-xs text-gray-500">
                          {getDocumentCount(company.documents, 'technical')}/3 documentos
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Nota informativa */}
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
