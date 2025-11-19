// src/app/company-register/page.tsx - VERSIÓN ACTUALIZADA
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  FileText,
  Building,
  AlertCircle,
} from "lucide-react";
import { useCompanyStore } from "@/storage/use-company-store";
import CompanyInfoForm from "./forms/company-info";
import CompanyDocumentsForm from "./forms/company-documents";
import { ROUTES } from '@/shared/constants/routes';

// Definir las 2 secciones
const COMPANY_SECTIONS = [
  {
    id: "1",
    title: "Información General",
    description: "Datos básicos, ubicación, sector económico y capacidades de la empresa",
    icon: Building,
    fields: [
      "Nombre de la empresa y NIT",
      "Tipo de empresa y fecha constitución", 
      "Contacto y representante legal",
      "Ubicación (departamento/municipio)",
      "Sector económico principal",
      "Años de experiencia y empleados",
      "Especializaciones por tipo de contrato",
      "Regiones de operación",
      "Capacidad financiera"
    ]
  },
  {
    id: "2", 
    title: "Documentos",
    description: "Documentos legales, financieros, técnicos y de experiencia",
    icon: FileText,
    fields: [
      "Documentos legales (3 archivos)",
      "Documentos financieros (3 archivos)",
      "Documentos técnicos (3 archivos)",
      "Certificados de experiencia",
      "Estados financieros",
      "Certificados tributarios"
    ]
  }
];

export default function CompanyRegisterPage() {
  const { company, loadCompany, isLoading, completionInfo } = useCompanyStore();
  const [openForm, setOpenForm] = useState<string | null>(null);

  // Cargar empresa al montar el componente
  useEffect(() => {
    loadCompany();
  }, [loadCompany]);

  const openById = (id: string) => setOpenForm(id);
  const closeForm = () => setOpenForm(null);

  // ✅ NUEVO: Función para obtener estado de sección basado en completionInfo
  const getStatus = (sectionId: string) => {
    if (!company) return "Pendiente";

    if (sectionId === "1") {
      // Sección 1: Información General
      const requiredFields = ["companyName", "nit", "companyType", "constitutionDate", "companyEmail", "phone", "legalManager", "department", "municipality", "sector"];
      const hasAllRequired = requiredFields.every(field => 
        company[field as keyof typeof company] != null && 
        company[field as keyof typeof company] !== "" && 
        company[field as keyof typeof company] !== undefined
      );
      
      return hasAllRequired ? "Completado" : "Pendiente";
    } else if (sectionId === "2") {
      // Sección 2: Documentos
      const hasDocuments = company.documents && (
        company.documents.legalDocument1Url || 
        company.documents.financialDocument1Url || 
        company.documents.technicalDocument1Url
      );
      return hasDocuments ? "Completado" : "Pendiente";
    }

    return "Pendiente";
  };

  // ✅ NUEVO: Colores según nivel de completitud
  const getProgressColor = () => {
    switch (completionInfo.level) {
      case 'completo':
        return 'bg-green-500';
      case 'parcial':
        return 'bg-yellow-500';
      case 'basico':
        return 'bg-orange-500';
      default:
        return 'bg-teal-300';
    }
  };

  const getProgressTextColor = () => {
    switch (completionInfo.level) {
      case 'completo':
        return 'text-green-200';
      case 'parcial':
        return 'text-yellow-200';
      case 'basico':
        return 'text-orange-200';
      default:
        return 'text-teal-200';
    }
  };

  const getProgressStatusText = () => {
    switch (completionInfo.level) {
      case 'completo':
        return 'Completo - Listo para evaluaciones';
      case 'parcial':
        return 'Parcial - Evaluaciones básicas';
      case 'basico':
        return 'Básico - Complete más información';
      default:
        return 'En progreso';
    }
  };

  const statusColor = (status: string) =>
    status === "Completado"
      ? "bg-green-100 text-green-700 border-green-200"
      : "bg-gray-100 text-gray-700 border-gray-200";

  const statusIcon = (status: string) =>
    status === "Completado" ? (
      <CheckCircle className="h-5 w-5 text-green-600" />
    ) : (
      <Clock className="h-5 w-5 text-gray-500" />
    );

  const renderForm = (sectionId: string) => {
    switch (sectionId) {
      case "1":
        return <CompanyInfoForm open={openForm === "1"} onClose={closeForm} />;
      case "2":
        return (
          <CompanyDocumentsForm open={openForm === "2"} onClose={closeForm} />
        );
      default:
        return null;
    }
  };

  if (isLoading) {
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

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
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
                Registro de Empresa
              </h1>
              <p className="text-teal-100 mt-1">
                Completa la información de tu empresa para obtener evaluaciones precisas en procesos SECOP
              </p>
            </div>

            {/* ✅ NUEVO: Progress Bar Mejorada */}
            <div className="text-right whitespace-nowrap">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-24 bg-teal-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${getProgressColor()}`}
                    style={{ width: `${completionInfo.percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-white">
                  {completionInfo.percentage}%
                </span>
              </div>
              <p className={`text-xs ${getProgressTextColor()}`}>
                {getProgressStatusText()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Alert para empresa no creada */}
        {!company?.id || company.id.includes("temp-id") ? (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-blue-800 font-medium">Empresa no registrada</p>
              <p className="text-blue-600 text-sm">
                Completa la información general para crear tu empresa y obtener evaluaciones de compatibilidad
              </p>
            </div>
          </div>
        ) : (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <div>
              <p className="text-green-800 font-medium">Empresa registrada</p>
              <p className="text-green-600 text-sm">
                ID: {company.id} | {completionInfo.percentage}% completado
                {completionInfo.missingFields.length > 0 && (
                  <span className="block text-orange-600 text-xs mt-1">
                    Campos pendientes: {completionInfo.missingFields.join(', ')}
                  </span>
                )}
              </p>
            </div>
          </div>
        )}

        {/* Información de Nivel de Completitud */}
        {completionInfo.percentage > 0 && completionInfo.percentage < 100 && (
          <div className={`mb-6 p-4 rounded-lg border ${
            completionInfo.level === 'completo' ? 'bg-green-50 border-green-200' :
            completionInfo.level === 'parcial' ? 'bg-yellow-50 border-yellow-200' :
            'bg-orange-50 border-orange-200'
          }`}>
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${
                completionInfo.level === 'completo' ? 'bg-green-500' :
                completionInfo.level === 'parcial' ? 'bg-yellow-500' :
                'bg-orange-500'
              }`}></div>
              <div>
                <p className={`font-medium ${
                  completionInfo.level === 'completo' ? 'text-green-800' :
                  completionInfo.level === 'parcial' ? 'text-yellow-800' :
                  'text-orange-800'
                }`}>
                  Nivel {completionInfo.level.charAt(0).toUpperCase() + completionInfo.level.slice(1)}
                </p>
                <p className={`text-sm ${
                  completionInfo.level === 'completo' ? 'text-green-600' :
                  completionInfo.level === 'parcial' ? 'text-yellow-600' :
                  'text-orange-600'
                }`}>
                  {completionInfo.level === 'completo' 
                    ? '✅ Tu empresa está completamente configurada para evaluaciones precisas'
                    : completionInfo.level === 'parcial'
                    ? '🟡 Completa más información para mejorar la precisión de las evaluaciones'
                    : '🟠 Información básica completada. Agrega más datos para mejores evaluaciones'
                  }
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Grid de Secciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMPANY_SECTIONS.map((section) => {
            const status = getStatus(section.id);
            const IconComponent = section.icon;

            return (
              <div
                key={section.id}
                className={`bg-card rounded-lg border ${statusColor(
                  status
                )} p-6 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col h-full`}
                onClick={() => openById(section.id)}
              >
                <div className="flex items-start justify-between mb-4 flex-1">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        status === "Completado" ? "bg-green-100" : "bg-muted"
                      }`}
                    >
                      <IconComponent
                        className={`h-6 w-6 ${
                          status === "Completado"
                            ? "text-green-600"
                            : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-card-foreground">
                        {section.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {section.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {statusIcon(status)}
                    <span
                      className={`text-sm font-medium ${
                        status === "Completado"
                          ? "text-green-700"
                          : "text-muted-foreground"
                      }`}
                    >
                      {status}
                    </span>
                  </div>
                </div>

                {/* Campos de la sección */}
                <div className="space-y-2 mb-4 flex-1">
                  {section.fields.map((field, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-sm"
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${
                          status === "Completado"
                            ? "bg-green-400"
                            : "bg-muted-foreground"
                        }`}
                      ></div>
                      <span className="text-muted-foreground">{field}</span>
                    </div>
                  ))}
                </div>

                {/* Botón */}
                <div className="mt-auto">
                  <button 
                    className={`w-full mt-4 py-2 px-4 border rounded-md font-medium transition-colors ${
                      status === "Completado"
                        ? "border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                        : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    }`}
                  >
                    {status === "Completado"
                      ? "Editar Información"
                      : "Completar Sección"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Renderizar formularios modales */}
        {COMPANY_SECTIONS.map((section) => (
          <div key={section.id}>{renderForm(section.id)}</div>
        ))}
      </div>
    </div>
  );
}
