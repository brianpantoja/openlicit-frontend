"use client";

import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  FileText,
  Loader2,
  Scale,
  DollarSign,
  Wrench,
  X,
  CheckCircle2,
  XCircle,
  Upload,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CopyButton } from "@/shared/ui/copybutton";

const mockProcess = {
  entidad: "ALCALDÍA DE CAICEDONIA - VALLE DEL CAUCA",
  modalidad: "Contratación mínima cuantía",
  numeroProceso: "2025-329",
  estado: "Convocatoria",
  objeto:
    "Prestación de servicios para aplicar la batería de riesgo psicosocial y encuesta de clima organizacional para el municipio de Caicedonia.",
  presupuesto: 5000000,
  localizacion: "Valle del Cauca - Caicedonia",
  clasificacion:
    "85121608 - Servicios de psicología / Gestión empresarial, cultura organizacional y talento humano",
};

// Requisitos ficticios por categoría
const requisitosIniciales = {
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
      cumple: false, // 1 falta → 67%
    },
  ],
  financiero: [
    { nombre: "Estados financieros actualizados", cumple: false },
    { nombre: "Certificado de ingresos DIAN", cumple: false },
    { nombre: "Declaración de renta 2023", cumple: true }, // 2 faltan → 33%
  ],
  tecnico: [
    { nombre: "Anexo técnico 3 diligenciado", cumple: true },
    { nombre: "Experiencia certificada", cumple: false },
    { nombre: "Registro de proveedores", cumple: false },
    { nombre: "Certificación adicional", cumple: false }, // 1 falta de 4 → 75%
    { nombre: "Documentación de soporte técnico", cumple: true },
  ],
};

export default function ProcessDetailPage() {
  const router = useRouter();
  const { id } = useParams();
  const [process, setProcess] = useState<any | null>(null);
  const [openModal, setOpenModal] = useState<string | null>(null);
  const [requisitos, setRequisitos] = useState(requisitosIniciales);
  const [detalleFaltante, setDetalleFaltante] = useState<any | null>(null); // para el segundo modal

  // Calcular porcentaje según los requisitos
  const calcularPorcentaje = (tipo: keyof typeof requisitos) => {
    const total = requisitos[tipo].length;
    const cumplidos = requisitos[tipo].filter((r) => r.cumple).length;
    return Math.round((cumplidos / total) * 100);
  };

  const progress = {
    juridico: calcularPorcentaje("juridico"),
    financiero: calcularPorcentaje("financiero"),
    tecnico: calcularPorcentaje("tecnico"),
  };

  const total =
    (progress.juridico + progress.financiero + progress.tecnico) / 3;

  useEffect(() => {
    setProcess(mockProcess);
  }, [id]);

  useEffect(() => {
    if (openModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [openModal]);

  // Simular subida del archivo (pasa a cumple)
  const handleGuardarArchivo = () => {
    if (!detalleFaltante) return;
    const { tipo, index } = detalleFaltante;
    const nuevos = { ...requisitos };
    nuevos[tipo as keyof typeof requisitos][index].cumple = true;
    setRequisitos(nuevos);
    setDetalleFaltante(null); // cerrar modal de subir archivo
  };

  if (!process)
    return (
      <div className="flex flex-col justify-center items-center h-64 bg-teal-50 rounded-2xl shadow-inner">
        <div className="flex items-center gap-3">
          <Loader2 className="w-7 h-7 text-teal-600 animate-spin" />
          <p className="text-teal-700 font-semibold text-lg animate-pulse">
            Cargando información del proceso...
          </p>
        </div>
      </div>
    );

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
        <h1 className="text-2xl font-bold text-teal-800 mb-2">
          Detalles del Proceso #{id}
        </h1>
      </div>

      {/* SECCIÓN 1: Información general */}
      <div className="bg-white shadow-md rounded-xl p-6 mt-4 border border-teal-100">
        <h2 className="text-lg font-bold text-teal-800 mb-4">
          Información general del proceso:
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-[353px_1fr] gap-x-16 gap-y-3 text-sm">
          <div className="font-bold text-teal-900">Entidad:</div>
          <div className="font-semibold text-gray-700">{process.entidad}</div>

          <div className="font-bold text-teal-900">Modalidad:</div>
          <div className="font-semibold text-gray-700">{process.modalidad}</div>

          <div className="font-bold text-teal-900">Número del proceso:</div>
          <div className="font-semibold text-gray-700">
            {process.numeroProceso}
          </div>

          <div className="font-bold text-teal-900">Estado del proceso:</div>
          <div className="text-green-700 font-semibold">{process.estado}</div>

          <div className="font-bold text-teal-900">Objeto:</div>
          <div className="font-semibold text-gray-700">{process.objeto}</div>

          <div className="font-bold text-teal-900">Presupuesto oficial:</div>
          <div className="text-teal-700 font-bold">
            ${process.presupuesto.toLocaleString("es-CO")}
          </div>

          <div className="font-bold text-teal-900">Localización:</div>
          <div className="font-semibold text-gray-700">
            {process.localizacion}
          </div>
        </div>
      </div>

      {/* SECCIÓN 2: Clasificación */}
      <div className="bg-white shadow-md rounded-xl p-6 mt-8 border border-teal-100">
        <h2 className="text-lg font-bold text-teal-800 mb-4">Clasificación:</h2>

        <div className="grid grid-cols-1 md:grid-cols-[375px_1fr] gap-x-10 gap-y-3 text-sm">
          <div className="font-bold text-teal-900">
            Clasificación UNSPSC por la entidad contratante:
          </div>
          <div className="font-semibold text-gray-700">
            85121608 - Servicios de psicología
          </div>

          <div className="font-bold text-teal-900">
            Clasificación Licitaciones.info:
          </div>
          <div className="font-semibold text-gray-700">
            Servicio de sicología, gestión empresarial, cultura organizacional y
            talento humano
          </div>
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
            { label: "Jurídicos", icon: <Scale />, key: "juridico" as const },
            {
              label: "Financieros",
              icon: <DollarSign />,
              key: "financiero" as const,
            },
            { label: "Técnicos", icon: <Wrench />, key: "tecnico" as const },
          ].map(({ label, icon, key }) => {
            const value = progress[key];

            // Definir color dinámico según porcentaje
            let colorClass = "bg-teal-200"; // 0%–33%
            if (value > 66 && value < 100)
              colorClass = "bg-teal-500"; // 67%–99%
            else if (value === 100) colorClass = "bg-teal-700"; // 100% exacto
            else if (value > 33) colorClass = "bg-teal-400"; // 34%–66%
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

      {/* MODAL DE EVALUACIÓN */}
      {openModal && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white w-[90%] md:w-[520px] rounded-2xl shadow-2xl relative p-7 border border-gray-200">
            {/* Botón Cerrar */}
            <button
              onClick={() => setOpenModal(null)}
              className="absolute top-4 right-4 group"
            >
              <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center transition-all duration-200 group-hover:bg-teal-100 group-active:scale-95">
                <X className="w-5 h-5 text-gray-600 group-hover:text-teal-700 transition-colors" />
              </div>
            </button>

            {/* Encabezado */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-teal-700">
                Evaluación{" "}
                {openModal.charAt(0).toUpperCase() + openModal.slice(1)}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Revisa los requisitos pendientes o completados
              </p>
            </div>

            {/* Lista de requisitos */}
            <div className="grid gap-3">
              {requisitos[openModal as keyof typeof requisitos].map(
                (req, i) => (
                  <div
                    key={i}
                    onClick={() =>
                      !req.cumple &&
                      setDetalleFaltante({
                        tipo: openModal,
                        index: i,
                        nombre: req.nombre,
                      })
                    }
                    className={`group flex justify-between items-center p-4 rounded-xl border-2 transition-all duration-200 ${
                      req.cumple
                        ? "border-green-200 bg-green-50 hover:border-green-300"
                        : "border-red-200 bg-red-50 hover:border-red-300 cursor-pointer"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          req.cumple ? " text-green-600" : " text-red-600"
                        }`}
                      >
                        {req.cumple ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <XCircle className="w-5 h-5" />
                        )}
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
                )
              )}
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
                <X className="w-5 h-5 text-gray-600 group-hover:text-teal-700 transition-colors" />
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
            <p className="text-sm text-gray-500 mb-4">
              Falta el documento que respalde este requisito. Adjunta el archivo
              correspondiente para marcarlo como cumplido.
            </p>

            <label className="block border-2 border-dashed border-teal-300 p-11 rounded-lg cursor-pointer text-center text-teal-600 hover:bg-teal-50">
              <Upload className="w-5 h-5 mx-auto mb-2" />
              <span className="text-sm font-medium">Seleccionar archivo</span>
              <input type="file" className="hidden" />
            </label>

            <button
              onClick={handleGuardarArchivo}
              className="mt-5 w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 rounded-lg transition"
            >
              Guardar y marcar como cumplido
            </button>
          </div>
        </div>
      )}

      {/* SECCIÓN 4: Datos de contacto */}
      <div className="bg-white shadow-md rounded-xl p-6 mt-8 border border-teal-100">
        <h2 className="text-lg font-bold text-teal-800 mb-4">
          Datos de contacto del proceso:
        </h2>
        <h3 className="text-sm font-semibold text-teal-800 mb-4">
          Fuentes relacionadas:
        </h3>

        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="flex items-start gap-2 w-full sm:w-1/3">
              <FileText className="text-teal-700 w-5 h-5 mt-1" />
              <p className="font-bold text-teal-900">SECOP II:</p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full sm:w-2/3 gap-2">
              <a
                href="https://community.secop.gov.co/Public/Tendering/OpportunityDetail/Index?noticeUID=CO1.NTC.9097970"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 hover:text-teal-800 hover:underline break-words text-sm flex-1"
              >
                https://community.secop.gov.co/Public/Tendering/OpportunityDetail/Index?noticeUID=CO1.NTC.9097970
              </a>
              <div className="ml-3 flex-shrink-0">
                <CopyButton textToCopy="https://community.secop.gov.co/Public/Tendering/OpportunityDetail/Index?noticeUID=CO1.NTC.9097970" />
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="flex items-start gap-2 w-full sm:w-1/3">
              <FileText className="text-teal-700 w-5 h-5 mt-1" />
              <p className="font-bold text-teal-900">
                Fuente para usuarios registrados en SECOP II:
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full sm:w-2/3 gap-2">
              <a
                href="https://www.secop.gov.co/CO1BusinessLine/Tendering/ContractNoticeView/Index?notice=CO1.NTC.9097970"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 hover:text-teal-800 hover:underline break-words text-sm flex-1"
              >
                https://www.secop.gov.co/CO1BusinessLine/Tendering/ContractNoticeView/Index?notice=CO1.NTC.9097970
              </a>
              <div className="ml-3 flex-shrink-0">
                <CopyButton textToCopy="https://community.secop.gov.co/Public/Tendering/OpportunityDetail/Index?noticeUID=CO1.NTC.9097970" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
