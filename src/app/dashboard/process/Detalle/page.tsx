// src/app/dashboard/process/Detalle/page.tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  FileText,
  Loader2,
  DollarSign,
  Building,
  Calendar,
  MapPin,
  Tag,
  Clock,
  Award,
  BarChart3,
  Target,
} from "lucide-react";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { CopyButton } from "@/shared/ui/copybutton";
import { useTracking } from "@/shared/hooks/use-tracking";
import {
  formatCurrency,
  formatDate,
} from "@/shared/utilities/process-formatters";
import { ProcessData } from "@/core/types/tracking";
import { procesoService } from "@/core/services/process.service";

export default function ProcessDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const processId = searchParams.get("processId");

  const processDetailQuery = useQuery({
    queryKey: ["process-detail", processId],
    queryFn: () => {
      if (!processId) throw new Error("processId es requerido");
      return procesoService.getProcessById(processId);
    },
    enabled: !!processId, 
  });
 
  const processData = useMemo((): ProcessData | undefined => {
    if (!processId) return undefined;
    if (processDetailQuery.data) {
      const data = processDetailQuery.data;
      return {
        processId: data.processId,
        title: data.title,
        reference: data.reference,
        description: data.description,
        entity: data.entity,
        region: data.region,
        basePrice: data.basePrice,
        publicationDate: data.publicationDate,
        offerReceptionDate: data.offerReceptionDate,
        estimatedOpeningDate: data.estimatedOpeningDate,
        contractingMode: data.contractingMode,
        status: data.status,
        processType: data.processType,
        unspsc: data.unspsc,
        secopLink: data.secopLink,

        entityNit: searchParams.get("nit_entidad") || "",
        entityCity: searchParams.get("ciudad_entidad") || "",

      };
    }
    let secopLink = searchParams.get("secopLink") || "";

    if (!secopLink) {
      const urlProcesoParam = searchParams.get("urlproceso");
      if (urlProcesoParam) {
        try {
          const urlProcesoObj = JSON.parse(urlProcesoParam);
          secopLink = urlProcesoObj.url || "";
        } catch {
          secopLink = urlProcesoParam;
        }
      }
    }

    return {
      processId: processId,
      title:
        searchParams.get("nombre_del_procedimiento") ||
        searchParams.get("title") ||
        "Proceso de contratación",
      reference:
        searchParams.get("referencia_del_proceso") ||
        searchParams.get("reference") ||
        "",
      description:
        searchParams.get("descripci_n_del_procedimiento") ||
        searchParams.get("description") ||
        "",
      entity: searchParams.get("entidad") || "Entidad pública",
      region:
        searchParams.get("departamento_entidad") ||
        searchParams.get("region") ||
        "",
      basePrice:
        Number(searchParams.get("precio_base")) ||
        Number(searchParams.get("basePrice")) ||
        0,
      publicationDate:
        searchParams.get("fecha_de_publicacion_del") ||
        searchParams.get("publicationDate") ||
        "",
      offerReceptionDate:
        searchParams.get("fecha_de_recepcion_de") ||
        searchParams.get("offerReceptionDate") ||
        "",
      estimatedOpeningDate:
        searchParams.get("fecha_de_apertura_de_respuesta") ||
        searchParams.get("estimatedOpeningDate") ||
        "",
      contractingMode:
        searchParams.get("modalidad_de_contratacion") ||
        searchParams.get("contractingMode") ||
        "",
      entityNit: searchParams.get("nit_entidad") || "",
      entityCity: searchParams.get("ciudad_entidad") || "",
      entityOrder: searchParams.get("ordenentidad") || "",
      phase: searchParams.get("fase") || "",
      duration: Number(searchParams.get("duracion")) || 0,
      durationUnit: searchParams.get("unidad_de_duracion") || "",
      contractType: searchParams.get("tipo_de_contrato") || "",
      procedureState: searchParams.get("estado_del_procedimiento") || "",
      adjudicated: searchParams.get("adjudicado") === "Si",
      adjudicatedValue:
        Number(searchParams.get("valor_total_adjudicacion")) || 0,
      adjudicatedDate: searchParams.get("fecha_adjudicacion") || "",
      providersWithOffers:
        Number(searchParams.get("proveedores_unicos_con")) || 0,
      visualizations: Number(searchParams.get("visualizaciones_del")) || 0,
      lotsNumber: Number(searchParams.get("numero_de_lotes")) || 0,
      status: {
        id: Number(searchParams.get("id_estado_del_procedimiento")) || 1,
        name: searchParams.get("estado_del_procedimiento") || "Publicado",
      },
      processType: {
        id: Number(searchParams.get("processTypeId")) || 1,
        name: searchParams.get("tipo_de_contrato") || "No especificado",
      },
      unspsc: {
        code:
          searchParams.get("codigo_principal_de_categoria") ||
          searchParams.get("unspscCode") ||
          "No especificado",
        description: searchParams.get("unspscDesc") || "Sin descripción",
      },
      secopLink: secopLink,
    };
  }, [processId, searchParams, processDetailQuery.data]);

  const { tracking, isLoading, error } = useTracking({
    processId: processId || undefined,
  });
  const isLoadingCombined = isLoading || processDetailQuery.isLoading;
  const errorCombined = error || processDetailQuery.error;
  const displayProcessData = tracking?.processData || processData;

  // Estados de carga y error
  if (isLoadingCombined) {
    return (
      <div className="min-h-screen bg-linear-to-br from-teal-50 via-white to-teal-100 p-8">
        <div className="flex flex-col justify-center items-center h-64 bg-teal-50 rounded-2xl shadow-inner">
          <div className="flex items-center gap-3">
            <Loader2 className="w-7 h-7 text-teal-600 animate-spin" />
            <p className="text-teal-700 font-semibold text-lg">
              Cargando información del proceso...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (errorCombined || !displayProcessData) {
    return (
      <div className="min-h-screen bg-linear-to-br from-teal-50 via-white to-teal-100 p-8">
        <button
          onClick={() => router.back()}
          className="flex items-center text-teal-700 hover:text-teal-900 font-medium mb-6 transition"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Volver a procesos
        </button>

        <div className="flex flex-col justify-center items-center h-96 bg-white rounded-2xl shadow-inner border border-teal-200">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-teal-600" />
            </div>

            <h2 className="text-xl font-bold text-teal-800 mb-2">
              {error ? "Error al cargar" : "Proceso no encontrado"}
            </h2>

            <p className="text-gray-600 mb-4">
              {error
                ? `Error: ${error.message}`
                : `No se encontró información para el proceso ${processId}`}
            </p>

            <button
              onClick={() => router.back()}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Volver a la búsqueda
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-teal-50 via-white to-teal-100 p-8">
      {/* Botón de regreso */}
      <button
        onClick={() => router.back()}
        className="flex items-center text-teal-700 hover:text-teal-900 font-medium mb-6 transition"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Volver a procesos
      </button>

      {/* Encabezado */}
      <div className="bg-white shadow-md rounded-2xl p-6 border border-teal-100">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-teal-800 mb-2">
              {displayProcessData?.title || "Proceso sin título"}
            </h1>
            <p className="text-gray-600 mb-2">
              {displayProcessData?.reference &&
                `Referencia: ${displayProcessData.reference}`}
            </p>
            <div className="flex flex-wrap gap-2">
              {displayProcessData?.status && (
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    displayProcessData.status.name === "Convocatoria" ||
                    displayProcessData.status.name === "Publicado"
                      ? "bg-green-100 text-green-800"
                      : displayProcessData.status.name === "Adjudicado"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {displayProcessData.status.name}
                </span>
              )}
              {displayProcessData?.phase && (
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                  {displayProcessData.phase}
                </span>
              )}
              {displayProcessData?.adjudicated && (
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                  Adjudicado
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SECCIÓN 1: Información general */}
      <div className="bg-white shadow-md rounded-xl p-6 mt-4 border border-teal-100">
        <h2 className="text-lg font-bold text-teal-800 mb-4 flex items-center gap-2">
          <Building className="w-5 h-5" />
          Información general del proceso
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          {/* Columna izquierda */}
          <div className="space-y-4">
            {displayProcessData?.entity && (
              <div>
                <div className="font-bold text-teal-900">
                  Entidad Contratante:
                </div>
                <div className="font-semibold text-gray-700">
                  {displayProcessData.entity ? displayProcessData.entity : "-"}
                </div>
                {displayProcessData.entityNit && (
                  <div className="text-xs text-gray-500">
                    NIT: {displayProcessData.entityNit}
                  </div>
                )}
              </div>
            )}

            {displayProcessData?.processType && (
              <div>
                <div className="font-bold text-teal-900">Tipo de Contrato:</div>
                <div className="font-semibold text-gray-700">
                  {displayProcessData.processType.name}
                </div>
              </div>
            )}

            {displayProcessData?.reference && (
              <div>
                <div className="font-bold text-teal-900">
                  Referencia del proceso:
                </div>
                <div className="font-semibold text-gray-700">
                  {displayProcessData.reference}
                </div>
              </div>
            )}

            {displayProcessData?.contractingMode && (
              <div>
                <div className="font-bold text-teal-900">
                  Modalidad de contratación:
                </div>
                <div className="font-semibold text-gray-700">
                  {displayProcessData.contractingMode}
                </div>
              </div>
            )}

            {displayProcessData?.entityOrder && (
              <div>
                <div className="font-bold text-teal-900">
                  Orden de la entidad:
                </div>
                <div className="font-semibold text-gray-700">
                  {displayProcessData.entityOrder}
                </div>
              </div>
            )}
          </div>

          {/* Columna derecha */}
          <div className="space-y-4">
            {displayProcessData?.publicationDate ? (
              <div>
                <div className="font-bold text-teal-900 flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Fecha de publicación:
                </div>
                <div className="font-semibold text-gray-700">
                  {displayProcessData.publicationDate
                    ? formatDate(displayProcessData.publicationDate)
                    : "-"}
                </div>
              </div>
            ) : null}

            {displayProcessData?.offerReceptionDate ? (
              <div>
                <div className="font-bold text-teal-900 flex items-center gap-1">
                  <Target className="w-4 h-4" />
                  Fecha de cierre de ofertas:
                </div>
                <div className="font-semibold text-gray-700">
                  {formatDate(displayProcessData.offerReceptionDate)}
                </div>
              </div>
            ) : null}

            {displayProcessData?.estimatedOpeningDate && (
              <div>
                <div className="font-bold text-teal-900 flex items-center gap-1">
                  <Award className="w-4 h-4" />
                  Fecha de apertura:
                </div>
                <div className="font-semibold text-gray-700">
                  {formatDate(displayProcessData.estimatedOpeningDate)}
                </div>
              </div>
            )}

            {displayProcessData?.basePrice &&
            displayProcessData.basePrice > 0 ? (
              <div>
                <div className="font-bold text-teal-900 flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  Presupuesto oficial:
                </div>
                <div className="text-teal-700 font-bold">
                  {formatCurrency(displayProcessData.basePrice)}
                </div>
              </div>
            ) : null}

            {displayProcessData?.duration && displayProcessData.duration > 0 ? (
              <div>
                <div className="font-bold text-teal-900 flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  Duración:
                </div>
                <div className="font-semibold text-gray-700">
                  {displayProcessData.duration}{" "}
                  {displayProcessData.durationUnit}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Descripción */}
        {displayProcessData?.description && (
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="font-bold text-teal-900 mb-2">
              Objeto del proceso:
            </div>
            <div className="font-semibold text-gray-700 leading-relaxed">
              {displayProcessData.description}
            </div>
          </div>
        )}
      </div>

      {/* SECCIÓN 2: Ubicación y clasificación */}
      <div className="bg-white shadow-md rounded-xl p-6 mt-8 border border-teal-100">
        <h2 className="text-lg font-bold text-teal-800 mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Ubicación y clasificación
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          {/* Información de ubicación */}
          <div className="space-y-4">
            <h3 className="font-semibold text-teal-700 mb-2">Ubicación</h3>
            {displayProcessData?.region && (
              <div>
                <div className="font-bold text-teal-900">Departamento:</div>
                <div className="font-semibold text-gray-700">
                  {displayProcessData.region}
                </div>
              </div>
            )}
            {displayProcessData?.entityCity &&
              displayProcessData.entityCity !== "No Definido" && (
                <div>
                  <div className="font-bold text-teal-900">Ciudad:</div>
                  <div className="font-semibold text-gray-700">
                    {displayProcessData.entityCity}
                  </div>
                </div>
              )}
          </div>

          {/* Información de clasificación */}
          <div className="space-y-4">
            <h3 className="font-semibold text-teal-700 mb-2">Clasificación</h3>
            {displayProcessData?.unspsc && (
              <div>
                <div className="font-bold text-teal-900 flex items-center gap-1">
                  <Tag className="w-4 h-4" />
                  Clasificación UNSPSC:
                </div>
                <div className="font-semibold text-gray-700">
                  {displayProcessData.unspsc.code} -{" "}
                  {displayProcessData.unspsc.description}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Estadísticas del proceso */}
      {displayProcessData?.visualizations ||
      displayProcessData?.providersWithOffers ||
      displayProcessData?.lotsNumber ? (
        <div className="bg-white shadow-md rounded-xl p-6 mt-8 border border-teal-100">
          <h2 className="text-lg font-bold text-teal-800 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Estadísticas del proceso
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {displayProcessData?.visualizations &&
            displayProcessData.visualizations > 0 ? (
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-700">
                  {displayProcessData.visualizations}
                </div>
                <div className="text-sm text-blue-600">Visualizaciones</div>
              </div>
            ) : null}
            {displayProcessData?.providersWithOffers &&
              displayProcessData.providersWithOffers > 0 && (
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-700">
                    {displayProcessData.providersWithOffers}
                  </div>
                  <div className="text-sm text-green-600">Ofertantes</div>
                </div>
              )}
            {displayProcessData?.lotsNumber &&
              displayProcessData.lotsNumber > 0 && (
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-700">
                    {displayProcessData.lotsNumber}
                  </div>
                  <div className="text-sm text-purple-600">Lotes</div>
                </div>
              )}
          </div>
        </div>
      ) : null}

      {/* SECCIÓN 3: Enlaces SECOP */}
      {displayProcessData?.secopLink && (
        <div className="bg-white shadow-md rounded-xl p-6 mt-8 border border-teal-100">
          <h2 className="text-lg font-bold text-teal-800 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Enlaces oficiales
          </h2>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="flex items-start gap-2 w-full sm:w-1/3">
                <FileText className="text-teal-700 w-5 h-5 mt-1" />
                <p className="font-bold text-teal-900">SECOP:</p>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full sm:w-2/3 gap-2">
                <a
                  href={displayProcessData.secopLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 hover:underline break-words text-sm flex-1"
                >
                  {displayProcessData.secopLink}
                </a>
                <div className="ml-3 flex-shrink-0">
                  <CopyButton textToCopy={displayProcessData.secopLink} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
