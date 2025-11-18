// src/app/dashboard/process/Detalle/page.tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  FileText,
  Loader2,
  Scale,
  DollarSign,
  Wrench,
  Building,
  Calendar,
  MapPin,
  Tag,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CopyButton } from "@/shared/ui/copybutton";
import { useTracking } from "@/shared/hooks/use-tracking";
import { formatCurrency, formatDate } from "@/shared/utilities/process-formatters";

// Interfaces para los requisitos
interface Requisito {
  nombre: string;
  cumple: boolean;
}

interface RequisitosPorTipo {
  juridico: Requisito[];
  financiero: Requisito[];
  tecnico: Requisito[];
}

interface DetalleFaltante {
  tipo: keyof RequisitosPorTipo;
  index: number;
  nombre: string;
}

// Requisitos ficticios por categoría
const requisitosIniciales: RequisitosPorTipo = {
  juridico: [
    {
      nombre: "Autorización del representante legal",
      cumple: true,
    },
    {
      nombre: "Hoja de vida en formato DAFP",
      cumple: true,
    },
    {
      nombre: "Declaración juramentada de bienes y rentas",
      cumple: false,
    },
  ],
  financiero: [
    { nombre: "Estados financieros actualizados", cumple: false },
    { nombre: "Certificado de ingresos DIAN", cumple: false },
    { nombre: "Declaración de renta 2023", cumple: true },
  ],
  tecnico: [
    { nombre: "Anexo técnico 3 diligenciado", cumple: true },
    { nombre: "Experiencia certificada", cumple: false },
    { nombre: "Registro de proveedores", cumple: false },
    { nombre: "Certificación adicional", cumple: false },
    { nombre: "Documentación de soporte técnico", cumple: true },
  ],
};

export default function ProcessDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const processId = searchParams.get('processId');
  
  const { 
    tracking, 
    isLoading, 
    error 
  } = useTracking(processId || undefined);
  
  const [openModal, setOpenModal] = useState<keyof RequisitosPorTipo | null>(null);
  const [requisitos, setRequisitos] = useState<RequisitosPorTipo>(requisitosIniciales);
  const [detalleFaltante, setDetalleFaltante] = useState<DetalleFaltante | null>(null);

  // Obtener datos del proceso desde el tracking
  const processData = tracking?.processData;

  // Calcular porcentaje según los requisitos
  const calcularPorcentaje = (tipo: keyof RequisitosPorTipo): number => {
    const total = requisitos[tipo].length;
    const cumplidos = requisitos[tipo].filter((r: Requisito) => r.cumple).length;
    return Math.round((cumplidos / total) * 100);
  };

  const progress = {
    juridico: calcularPorcentaje("juridico"),
    financiero: calcularPorcentaje("financiero"),
    tecnico: calcularPorcentaje("tecnico"),
  };

  const total = (progress.juridico + progress.financiero + progress.tecnico) / 3;

  useEffect(() => {
    if (openModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [openModal]);

  // Simular subida del archivo
  const handleGuardarArchivo = () => {
    if (!detalleFaltante) return;
    const { tipo, index } = detalleFaltante;
    const nuevos = { ...requisitos };
    nuevos[tipo][index].cumple = true;
    setRequisitos(nuevos);
    setDetalleFaltante(null);
  };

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

  if (error || !tracking) {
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
                : `No se encontró información para el proceso ${processId}`
              }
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
          <div>
            <h1 className="text-2xl font-bold text-teal-800 mb-2">
              {processData?.title || "Proceso sin título"}
            </h1>
            <p className="text-gray-600">
              {processData?.reference && `Referencia: ${processData.reference}`}
            </p>
          </div>
          {processData?.status && (
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              processData.status.name === "Convocatoria" 
                ? "bg-green-100 text-green-800"
                : "bg-blue-100 text-blue-800"
            }`}>
              {processData.status.name}
            </span>
          )}
        </div>
      </div>

      {/* SECCIÓN 1: Información general */}
      <div className="bg-white shadow-md rounded-xl p-6 mt-4 border border-teal-100">
        <h2 className="text-lg font-bold text-teal-800 mb-4 flex items-center gap-2">
          <Building className="w-5 h-5" />
          Información general del proceso
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {/* Columna izquierda */}
          <div className="space-y-3">
            {processData?.entity && (
              <div>
                <div className="font-bold text-teal-900">Entidad:</div>
                <div className="font-semibold text-gray-700">{processData.entity}</div>
              </div>
            )}
            
            {processData?.processType && (
              <div>
                <div className="font-bold text-teal-900">Modalidad:</div>
                <div className="font-semibold text-gray-700">{processData.processType.name}</div>
              </div>
            )}
            
            {processData?.reference && (
              <div>
                <div className="font-bold text-teal-900">Número del proceso:</div>
                <div className="font-semibold text-gray-700">{processData.reference}</div>
              </div>
            )}
            
            {processData?.contractingMode && (
              <div>
                <div className="font-bold text-teal-900">Modalidad de contratación:</div>
                <div className="font-semibold text-gray-700">{processData.contractingMode}</div>
              </div>
            )}
          </div>

          {/* Columna derecha */}
          <div className="space-y-3">
            {processData?.publicationDate && (
              <div>
                <div className="font-bold text-teal-900 flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Fecha de publicación:
                </div>
                <div className="font-semibold text-gray-700">
                  {formatDate(processData.publicationDate)}
                </div>
              </div>
            )}
            
            {processData?.offerReceptionDate && (
              <div>
                <div className="font-bold text-teal-900">Fecha de cierre de ofertas:</div>
                <div className="font-semibold text-gray-700">
                  {formatDate(processData.offerReceptionDate)}
                </div>
              </div>
            )}
            
            {processData?.estimatedOpeningDate && (
              <div>
                <div className="font-bold text-teal-900">Fecha estimada de apertura:</div>
                <div className="font-semibold text-gray-700">
                  {formatDate(processData.estimatedOpeningDate)}
                </div>
              </div>
            )}
            
            {processData?.basePrice && (
              <div>
                <div className="font-bold text-teal-900 flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  Presupuesto oficial:
                </div>
                <div className="text-teal-700 font-bold">
                  {formatCurrency(processData.basePrice)}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Descripción - ancho completo */}
        {processData?.description && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="font-bold text-teal-900 mb-2">Objeto del proceso:</div>
            <div className="font-semibold text-gray-700 leading-relaxed">
              {processData.description}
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {/* Información de ubicación */}
          {processData?.region && (
            <div>
              <div className="font-bold text-teal-900">Región/Localización:</div>
              <div className="font-semibold text-gray-700">{processData.region}</div>
            </div>
          )}
          
          {/* Información de clasificación */}
          {processData?.unspsc && (
            <div>
              <div className="font-bold text-teal-900 flex items-center gap-1">
                <Tag className="w-4 h-4" />
                Clasificación UNSPSC:
              </div>
              <div className="font-semibold text-gray-700">
                {processData.unspsc.code} - {processData.unspsc.description}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SECCIÓN 3: Evaluación */}
      <div className="bg-white shadow-md rounded-xl p-6 mt-8 border border-teal-100">
        <h2 className="text-lg font-bold text-teal-800 flex items-center gap-2">
          Evaluación del proceso
        </h2>
        <div className="text-center mt-4">
          <p className="text-4xl font-bold text-teal-700">
            {Math.round(total)}%
          </p>
          <p className="text-sm text-gray-600">
            Cumplimiento alcanzado por la empresa en los requisitos del proceso.
          </p>
        </div>

        <div className="mt-6 space-y-4">
          {[
            { label: "Jurídicos", icon: <Scale className="w-4 h-4" />, key: "juridico" as const },
            { label: "Financieros", icon: <DollarSign className="w-4 h-4" />, key: "financiero" as const },
            { label: "Técnicos", icon: <Wrench className="w-4 h-4" />, key: "tecnico" as const },
          ].map(({ label, icon, key }) => {
            const value = progress[key];
            let colorClass = "bg-teal-200";
            if (value > 66 && value < 100) colorClass = "bg-teal-500";
            else if (value === 100) colorClass = "bg-teal-700";
            else if (value > 33) colorClass = "bg-teal-400";
            
            return (
              <div
                key={key}
                onClick={() => setOpenModal(key)}
                className="p-3 rounded-lg transition-all duration-300 hover:bg-teal-50 hover:shadow-md hover:scale-[1.01] cursor-pointer"
              >
                <div className="flex justify-between text-sm mb-1 text-gray-700">
                  <span className="flex items-center gap-2 text-teal-800 font-semibold">
                    {icon} {label}
                  </span>
                  <span className="font-medium">{value}%</span>
                </div>
                <div className="w-full bg-teal-100 rounded-full h-3">
                  <div
                    className={`${colorClass} h-3 rounded-full transition-all duration-500`}
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECCIÓN 4: Enlaces SECOP */}
      {processData?.secopLink && (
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
                  href={processData.secopLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:text-teal-800 hover:underline break-words text-sm flex-1"
                >
                  {processData.secopLink}
                </a>
                <div className="ml-3 flex-shrink-0">
                  <CopyButton textToCopy={processData.secopLink} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE EVALUACIÓN */}
      {openModal && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white w-[90%] md:w-[520px] rounded-2xl shadow-2xl relative p-7 border border-gray-200">
            <button
              onClick={() => setOpenModal(null)}
              className="absolute top-4 right-4 group"
            >
              <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center transition-all duration-200 group-hover:bg-teal-100 group-active:scale-95">
                <span className="text-gray-600 group-hover:text-teal-700 transition-colors">×</span>
              </div>
            </button>

            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-teal-700">
                Evaluación {(openModal as string).charAt(0).toUpperCase() + (openModal as string).slice(1)}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Revisa los requisitos pendientes o completados
              </p>
            </div>

            <div className="grid gap-3">
              {requisitos[openModal].map((req: Requisito, i: number) => (
                <div
                  key={i}
                  onClick={() => !req.cumple && setDetalleFaltante({
                    tipo: openModal,
                    index: i,
                    nombre: req.nombre,
                  })}
                  className={`group flex justify-between items-center p-4 rounded-xl border-2 transition-all duration-200 ${
                    req.cumple
                      ? "border-green-200 bg-green-50 hover:border-green-300"
                      : "border-red-200 bg-red-50 hover:border-red-300 cursor-pointer"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        req.cumple ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {req.cumple ? "✓" : "✗"}
                    </div>
                    <p className="text-gray-700 font-medium">{req.nombre}</p>
                  </div>

                  <span
                    className={`text-sm font-bold whitespace-nowrap ${
                      req.cumple ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    {req.cumple ? "CUMPLE" : "NO CUMPLE"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL SECUNDARIO (subida de archivo) */}
      {detalleFaltante && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white w-[90%] md:w-[520px] rounded-2xl shadow-2xl relative p-7 border border-gray-200">
            <button
              onClick={() => setDetalleFaltante(null)}
              className="absolute top-4 right-4 group"
            >
              <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center transition-all duration-200 group-hover:bg-teal-100 group-active:scale-95">
                <span className="text-gray-600 group-hover:text-teal-700 transition-colors">×</span>
              </div>
            </button>

            <h2 className="text-2xl text-center font-bold text-teal-700 mb-4">
              Subir documento faltante
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Requisito:{" "}
              <span className="font-semibold text-gray-800">
                {detalleFaltante.nombre}
              </span>
            </p>
            
            <div className="border-2 border-dashed border-teal-300 p-8 rounded-lg text-center text-teal-600 hover:bg-teal-50 cursor-pointer">
              <p className="text-sm font-medium">Haz clic para seleccionar archivo</p>
              <p className="text-xs text-gray-500 mt-1">Formatos: PDF, DOC, DOCX</p>
            </div>

            <button
              onClick={handleGuardarArchivo}
              className="mt-5 w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 rounded-lg transition"
            >
              Guardar y marcar como cumplido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
