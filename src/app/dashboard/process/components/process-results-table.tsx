// src/app/dashboard/process/components/process-results-table.tsx
"use client";

import { ProcesoResponse } from "@/core/types/process";
import {
  formatCurrency,
  formatDate,
} from "@/shared/utilities/process-formatters";
import { Star, Share2, ExternalLink, Loader2 } from "lucide-react";
import { ProcessPagination } from "./process-pagination";
import { useRouter } from "next/navigation";
import { useTracking } from "@/shared/hooks/use-tracking"; // ✅ Importar el hook
import { TrackingStatus } from "@/core/types/tracking"; // ✅ Importar el enum

interface ProcessResultsTableProps {
  resultados: ProcesoResponse[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  onPageChange: (page: number) => void;
}

// Componente interno compacto para el botón de seguimiento
const CompactTrackingButton = ({ process }: { process: ProcesoResponse }) => {
  const { tracking, createTracking, deleteTracking, isCreating, isDeleting } =
    useTracking(process.processId);

  const handleToggleTracking = (e: React.MouseEvent): void => {
    e.stopPropagation();
    console.log(
      "⭐ [TABLE] Click en botón de seguimiento para:",
      process.processId
    );

    if (tracking) {
      // Si ya está siguiendo, eliminar
      console.log("🗑️ [TABLE] Eliminando seguimiento existente:", tracking.id);
      deleteTracking(tracking.id);
    } else {
      // Si no está siguiendo, crear nuevo seguimiento SIN processData
      console.log(
        "📝 [TABLE] Creando nuevo seguimiento para:",
        process.processId
      );

      const createTrackingDto = {
        processId: process.processId,
        personalNotes: "",
        isFavorite: true,
        status: TrackingStatus.ACTIVE,
        // ❌ NO incluir processData - el backend lo rechaza
      };

      console.log("📤 [TABLE] Enviando DTO básico:", createTrackingDto);
      createTracking(createTrackingDto);
    }
  };

  const isTracking = Boolean(tracking);
  const isLoading = isCreating || isDeleting;

  return (
    <button
      onClick={handleToggleTracking}
      disabled={isLoading}
      className="p-1.5 rounded-full hover:bg-yellow-100 text-yellow-500 transition-colors disabled:opacity-50"
      title={isTracking ? "Dejar de seguir" : "Seguir proceso"}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : isTracking ? (
        <Star
          className={`w-4 h-4 ${
            tracking?.isFavorite
              ? "fill-yellow-400 text-yellow-400"
              : "text-yellow-500"
          }`}
        />
      ) : (
        <Star className="w-4 h-4 text-yellow-500" />
      )}
    </button>
  );
};

export const ProcessResultsTable = ({
  resultados,
  pagination,
  onPageChange,
}: ProcessResultsTableProps) => {
  const router = useRouter();

  return (
    <div className="w-full max-w-8xl mt-8 bg-white rounded-xl shadow-md overflow-hidden">
      <div className="w-full rounded-xl overflow-x-auto">
        <table className="w-full min-w-[1000px] border-collapse text-sm rounded-xl overflow-hidden">
          <thead className="bg-teal-600 text-white rounded-t-xl">
            <tr>
              <th className="py-3 px-2 text-center font-semibold">Entidad</th>
              <th className="py-3 px-2 text-center font-semibold">
                Referencia
              </th>
              <th className="py-3 px-2 text-center font-semibold">Título</th>
              <th className="py-3 px-2 text-center font-semibold">Estado</th>
              <th className="py-3 px-2 text-center font-semibold">Tipo</th>
              <th className="py-3 px-2 text-center font-semibold">Región</th>
              <th className="py-3 px-2 text-center font-semibold">
                Precio Base
              </th>
              <th className="py-3 px-2 text-center font-semibold">
                Fecha Publicación
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-teal-100 text-gray-800 bg-white">
            {resultados.map((item, index) => (
              <tr
                key={`${item.processId}-${index}`}
                onClick={() =>
                  router.push(
                    `/dashboard/process/Detalle?processId=${item.processId}`
                  )
                }
                className="group hover:bg-teal-50 transition duration-150 ease-in-out text-center cursor-pointer"
              >
                <td className="py-3 px-2 font-semibold text-teal-800">
                  {item.entity}
                </td>
                <td className="py-3 px-2">{item.reference}</td>
                <td className="py-3 px-2">{item.title}</td>
                <td className="py-3 px-2 text-center align-middle relative group overflow-hidden">
                  <div className="flex flex-col items-center justify-center h-full">
                    <span
                      className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-transform duration-300 ease-in-out
                      ${
                        item.status?.name === "Publicado"
                          ? "bg-green-100 text-green-800"
                          : item.status?.name === "Adjudicado"
                          ? "bg-blue-100 text-blue-800"
                          : item.status?.name === "Cerrado"
                          ? "bg-gray-100 text-gray-800"
                          : "bg-yellow-100 text-yellow-800"
                      }
                            group-hover:-translate-y-3
                      `}
                    >
                      {item.status?.name || "N/A"}
                    </span>
                    {/* Íconos debajo del título - VERSIÓN COMPACTA */}
                    <div className="absolute left-1/2 bottom-2 -translate-x-1/2 flex items-center justify-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out">
                      {/* ✅ BOTÓN DE SEGUIMIENTO COMPACTO */}
                      <CompactTrackingButton process={item} />

                      {/* Compartir */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigator.clipboard.writeText(item.secopLink || "");
                          alert("Enlace copiado al portapapeles");
                        }}
                        className="p-1.5 rounded-full hover:bg-blue-100 text-blue-500 transition-colors"
                        title="Copiar enlace"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                      {/* Ver en SECOP */}
                      <a
                        href={item.secopLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded-full hover:bg-teal-100 text-teal-600 transition-colors"
                        title="Ver en SECOP"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-2">
                  <span className="inline-flex items-center px-3 py-2 text-sm text-gray-800">
                    {item.processType?.name || "N/A"}
                  </span>
                </td>
                <td className="py-3 px-2">{item.region}</td>
                <td className="py-3 px-2">{formatCurrency(item.basePrice)}</td>
                <td className="py-3 px-2">
                  {formatDate(item.publicationDate)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      {pagination.totalPages > 1 && (
        <ProcessPagination
          pagination={pagination}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
};
