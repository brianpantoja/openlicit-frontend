// src/app/company-register/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  MapPin,
  FileText,
  Building,
  AlertCircle,
} from "lucide-react";
import { useCompanyStore } from "@/storage/useCompanyStore";
import CompanyInfoForm from "./forms/CompanyInfoForm";
import CompanyLocationForm from "./forms/companyLocationForm";
import CompanyDocumentsForm from "./forms/companyDocumentsForm";
import CompanySectorsForm from "./forms/companySectorsForm";
import { ROUTES } from '@/shared/constants/routes';

export default function CompanyRegisterPage() {
  const { company, loadCompany, isLoading } = useCompanyStore();
  const [openForm, setOpenForm] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  // Inicializar la compañía al cargar el componente
  useEffect(() => {
    loadCompany();
  }, [loadCompany]);

  // Calcular progreso total
  useEffect(() => {
    if (!company) {
      setProgress(0);
      return;
    }
    <Link href={ROUTES.DASHBOARD}></Link>
    let completedSections = 0;

    // Sección 1: Información General
    if (
      company.nit &&
      company.tipoEmpresa &&
      company.fechaConstitucion &&
      company.correoEmpresarial &&
      company.telefono &&
      company.representanteLegal
    ) {
      completedSections++;
    }

    // Sección 2: Ubicación
    if (
      company.location &&
      company.location.departamento &&
      company.location.municipio &&
      company.location.minCuantia &&
      company.location.maxCuantia
    ) {
      completedSections++;
    }

    // Sección 3: Documentos
    if (
      company.documents &&
      (company.documents.rutUrl ||
        company.documents.camaraComercioUrl ||
        company.documents.cedulaRepresentanteUrl)
    ) {
      completedSections++;
    }

    // Sección 4: Sectores
    if (company.sectors && company.sectors.length > 0) {
      completedSections++;
    }

    setProgress((completedSections / 4) * 100);
  }, [company]);

  const openById = (id: string) => setOpenForm(id);
  const closeForm = () => setOpenForm(null);

  const sections = [
    {
      id: "1",
      title: "Información General",
      description: "Datos básicos de tu empresa",
      icon: Building,
      fields: [
        "NIT",
        "Tipo de empresa",
        "Fecha constitución",
        "Correo",
        "Teléfono",
        "Representante legal",
      ],
    },
    {
      id: "2",
      title: "Ubicación y Ámbito",
      description: "Ubicación y rangos de contratación",
      icon: MapPin,
      fields: ["Departamento", "Municipio", "Cuantía mínima", "Cuantía máxima"],
    },
    {
      id: "3",
      title: "Documentos Legales",
      description: "Documentos requeridos",
      icon: FileText,
      fields: ["RUT", "Cámara de comercio", "Cédula representante"],
    },
    {
      id: "4",
      title: "Sectores Económicos",
      description: "Actividades de tu empresa",
      icon: CheckCircle,
      fields: ["Sectores CIIU"],
    },
  ];

  const getStatus = (sectionId: string): "Pendiente" | "Completado" => {
    if (!company) return "Pendiente";

    switch (sectionId) {
      case "1":
        return company.nit &&
          company.tipoEmpresa &&
          company.fechaConstitucion &&
          company.correoEmpresarial &&
          company.telefono &&
          company.representanteLegal
          ? "Completado"
          : "Pendiente";
      case "2":
        return company.location &&
          company.location.departamento &&
          company.location.municipio &&
          company.location.minCuantia &&
          company.location.maxCuantia
          ? "Completado"
          : "Pendiente";
      case "3":
        return company.documents &&
          (company.documents.rutUrl ||
            company.documents.camaraComercioUrl ||
            company.documents.cedulaRepresentanteUrl)
          ? "Completado"
          : "Pendiente";
      case "4":
        return company.sectors && company.sectors.length > 0
          ? "Completado"
          : "Pendiente";
      default:
        return "Pendiente";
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
          <CompanyLocationForm open={openForm === "2"} onClose={closeForm} />
        );
      case "3":
        return (
          <CompanyDocumentsForm open={openForm === "3"} onClose={closeForm} />
        );
      case "4":
        return (
          <CompanySectorsForm open={openForm === "4"} onClose={closeForm} />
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
                Completa la información de tu empresa para comenzar a participar
                en procesos de contratación
              </p>
            </div>

            {/* Progress Bar */}
            <div className="text-right whitespace-nowrap">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-24 bg-teal-700 rounded-full h-2">
                  <div
                    className="bg-teal-300 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-white">
                  {Math.round(progress)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Alert para empresa no creada - Manteniendo tu estilo */}
        {!company?.id || company.id.includes("temp-id") ? (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-blue-800 font-medium">Empresa no registrada</p>
              <p className="text-blue-600 text-sm">
                Completa la información general para crear tu empresa
              </p>
            </div>
          </div>
        ) : (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <div>
              <p className="text-green-800 font-medium">Empresa registrada</p>
              <p className="text-green-600 text-sm">ID: {company.id}</p>
            </div>
          </div>
        )}

        {/* Grid de Secciones - Manteniendo tu estructura original de bloques */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section) => {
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
                <button className="w-full mt-4 py-2 px-4 border border-primary text-primary rounded-md font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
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
        {sections.map((section) => (
          <div key={section.id}>{renderForm(section.id)}</div>
        ))}
      </div>
    </div>
  );
}
