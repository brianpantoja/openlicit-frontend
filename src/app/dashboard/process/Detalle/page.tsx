// src/app/dashboard/process/Detalle/page.tsx - VERSIÓN COMPLETA CORREGIDA
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  FileText,
  Loader2,
  Scale,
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
import { CopyButton } from "@/shared/ui/copybutton";
import { useTracking } from "@/shared/hooks/use-tracking";
import {
  formatCurrency,
  formatDate,
} from "@/shared/utilities/process-formatters";
import { ProcessData } from "@/core/types/tracking";
import { useCompanyStore } from "@/storage/use-company-store";
import { ProcessEvaluator } from "@/shared/utilities/process-evaluator";

// Interface para el criterio de evaluación
interface EvaluationCriterion {
  name: string;
  score: number;
  description: string;
}

export default function ProcessDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const processId = searchParams.get("processId");

  //  Obtener datos de la empresa desde el store
  const { company } = useCompanyStore();

  // OBTENER TODOS LOS CAMPOS DE LA API SECOP CON MANEJO DE urlproceso
  const processData = useMemo((): ProcessData | undefined => {
    if (!processId) return undefined;

    // Manejar correctamente el urlproceso que viene como objeto
    let secopLink = searchParams.get("secopLink") || "";

    // Si no hay secopLink directo, buscar en urlproceso (que viene como objeto JSON)
    if (!secopLink) {
      const urlProcesoParam = searchParams.get("urlproceso");
      if (urlProcesoParam) {
        try {
          // Intentar parsear como JSON (viene como {"url": "https://..."})
          const urlProcesoObj = JSON.parse(urlProcesoParam);
          secopLink = urlProcesoObj.url || "";
        } catch {
          // Si no es JSON, usar directamente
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
      secopLink: secopLink, //maneja el urlproceso
    };
  }, [processId, searchParams]);

  const { tracking, isLoading, error } = useTracking({
    processId: processId || undefined,
    processData: processData,
  });

  const displayProcessData = tracking?.processData || processData;

  //Evaluación independiente para cualquier proceso
  const evaluation = useMemo(() => {
    if (!processData || !company) return undefined;

    // Evaluar cualquier proceso, no solo los seguidos
    return ProcessEvaluator.evaluateProcess(processData, company);
  }, [processData, company]); // Depende de processData y company, no del tracking

  // Estados de carga y error
  if (isLoading) {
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

  if (error || !displayProcessData) {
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

      {/* SECCIÓN 1: Información general MEJORADA */}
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

        {/* Descripción - ancho completo */}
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

      {/* SECCIÓN 2: Ubicación y clasificación  */}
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
      {/* SECCIÓN 3: Evaluación de Compatibilidad */}
      {evaluation && (
        <div className="bg-white shadow-md rounded-xl p-6 mt-8 border border-teal-100">
          <h2 className="text-lg font-bold text-teal-800 mb-4 flex items-center gap-2">
            <Scale className="w-5 h-5" />
            Evaluación de Compatibilidad
          </h2>

          {/* Puntuación general */}
          <div className="text-center mb-6">
            <div
              className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-4 ${
                evaluation.overallScore >= 80
                  ? "bg-gradient-to-br from-green-500 to-green-700"
                  : evaluation.overallScore >= 45
                  ? "bg-gradient-to-br from-yellow-500 to-yellow-700"
                  : "bg-gradient-to-br from-red-500 to-red-700"
              }`}
            >
              <span className="text-2xl font-bold text-white">
                {evaluation.overallScore}%
              </span>
            </div>
            <h3 className="text-xl font-bold text-teal-800 mb-2">
              Compatibilidad {evaluation.compatibilityLevel}
            </h3>
            <p className="text-gray-600 text-sm">
              Coincidencia entre el proceso y tu perfil empresarial
            </p>
          </div>

          {/* Criterios de evaluación */}
          <div className="space-y-4 mb-6">
            <h4 className="font-semibold text-teal-700">
              Criterios Evaluados:
            </h4>
            {evaluation.criteria.map(
              (criterion: EvaluationCriterion, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-800">
                        {criterion.name}
                      </span>
                      <span className="text-sm font-bold text-teal-700">
                        {criterion.score}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          criterion.score >= 80
                            ? "bg-green-500"
                            : criterion.score >= 60
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                        style={{ width: `${criterion.score}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      {criterion.description}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Fortalezas y mejoras */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Fortalezas
              </h4>
              <ul className="text-sm text-green-700 space-y-1">
                {evaluation.strengths.map((strength: string, index: number) => (
                  <li key={index}>• {strength}</li>
                ))}
              </ul>
            </div>

            <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <h4 className="font-semibold text-orange-800 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                Áreas de Mejora
              </h4>
              <ul className="text-sm text-orange-700 space-y-1">
                {evaluation.improvements.map(
                  (improvement: string, index: number) => (
                    <li key={index}>• {improvement}</li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Recomendación */}
          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800">
              <strong>Recomendación:</strong>{" "}
              {evaluation.overallScore >= 80
                ? "Proceso altamente recomendado. Tu empresa cumple con la mayoría de criterios."
                : evaluation.overallScore >= 45
                ? "Proceso recomendable. Considera fortalecer las áreas identificadas."
                : "Evalúa cuidadosamente. Se recomienda mejorar el perfil antes de participar."}
            </p>
          </div>
        </div>
      )}

      {/* Mensajes mejorados cuando no hay evaluación */}
      {!evaluation && !isLoading && company && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mt-8">
          <div className="text-center">
            <p className="text-yellow-700 mb-3">
              ⚠️ Completa tu perfil empresarial para obtener una evaluación
              precisa de compatibilidad
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => router.push("/company-profile")}
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                Completar Perfil
              </button>
              <button
                onClick={() => router.push("/dashboard/company")}
                className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                Ver Mi Empresa
              </button>
            </div>
          </div>
        </div>
      )}

      {!evaluation && !isLoading && !company && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mt-8">
          <div className="text-center">
            <p className="text-blue-700 mb-3">
              ℹ️ Regístrate como empresa para obtener evaluaciones de
              compatibilidad con procesos SECOP
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => router.push("/register")}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                Registrar Empresa
              </button>
              <button
                onClick={() => router.push("/login")}
                className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                Iniciar Sesión
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECCIÓN 4: Enlaces SECOP */}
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
