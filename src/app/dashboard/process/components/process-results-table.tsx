"use client";

import { ProcesoResponse } from "@/core/types/process";
import { formatCurrency } from "@/shared/utilities/process-formatters";
import { Star, Share2, ExternalLink, Loader2 } from "lucide-react";
import { ProcessPagination } from "./process-pagination";
import { useTracking } from "@/shared/hooks/use-tracking";
import { TrackingStatus } from "@/core/types/tracking";
import { formatDateFns } from "@/shared/utilities/format-date";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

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

// Componente interno
const StarButton = ({ process }: { process: ProcesoResponse }) => {
  const { tracking, createTracking, deleteTracking, isCreating, isDeleting } =
    useTracking({
      processId: process.processId,
      processData: process,
    });

  const handleStarClick = async (e: React.MouseEvent): Promise<void> => {
    e.stopPropagation();

    if (tracking) {
      await deleteTracking(tracking.id);
    } else {
      const createTrackingDto = {
        processId: process.processId,
        personalNotes: "",
        isFavorite: true,
        status: TrackingStatus.ACTIVE,
        processData: {
          processId: process.processId,
          title: process.title,
          entity: process.entity,
          secopLink: process.secopLink,
        },
      };
      await createTracking(createTrackingDto);
    }
  };

  const isTracking = Boolean(tracking);
  const isLoading = isCreating || isDeleting;
  return (
    <button
      onClick={handleStarClick}
      disabled={isLoading}
      className="p-1.5 rounded-full hover:bg-yellow-100 transition-colors disabled:opacity-50"
      title={isTracking ? "Dejar de seguir" : "Seguir proceso"}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-yellow-500" />
      ) : (
        <Star
          className={`w-4 h-4 ${
            isTracking ? "fill-yellow-400 text-yellow-400" : "text-yellow-500"
          }`}
        />
      )}
    </button>
  );
};

// Componente del Overlay que solo se renderiza en el cliente
const Overlay = ({ item }: { item: ProcesoResponse }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; // No renderizar nada en el servidor
  }

  return (
    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 flex items-center gap-2 bg-white border border-teal-300 rounded-lg px-4 py-2 shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
      <StarButton process={item} />
      <button
        onClick={(e) => {
          e.stopPropagation();
          navigator.clipboard.writeText(item.secopLink || "");
          alert("Enlace copiado al portapapeles");
        }}
        className="p-2 rounded-full hover:bg-blue-50 text-blue-600 transition-colors"
        title="Copiar enlace"
      >
        <Share2 className="w-4 h-4" />
      </button>
      <a
        href={item.secopLink}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="p-2 rounded-full hover:bg-teal-50 text-teal-600 transition-colors"
        title="Ver en SECOP"
      >
        <ExternalLink className="w-4 h-4" />
      </a>
      <button
        onClick={(e) => {
          e.stopPropagation();
          const detailUrl = `/dashboard/process/Detalle?processId=${item.processId}`;
          window.open(detailUrl, '_blank');
        }}
        className="p-2 rounded-full hover:bg-purple-50 text-purple-600 transition-colors"
        title="Abrir en nueva pestaña"
      >
        <span className="text-xs font-bold">+</span>
      </button>
    </div>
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
                className="group hover:bg-teal-50 transition duration-150 ease-in-out text-center cursor-pointer relative"
              >
                <td className="py-3 px-2 font-semibold text-teal-800">
                  {item.entity}
                </td>
                <td className="py-3 px-2">{item.reference}</td>
                <td className="py-3 px-2">{item.title}</td>
                <td className="py-3 px-2 text-center align-middle">
                  <span
                    className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium
          ${
            item.status?.name === "Publicado"
              ? "bg-green-100 text-green-800"
              : item.status?.name === "Adjudicado"
              ? "bg-blue-100 text-blue-800"
              : item.status?.name === "Cerrado"
              ? "bg-gray-100 text-gray-800"
              : "bg-yellow-100 text-yellow-800"
          }`}
                  >
                    {item.status?.name || "N/A"}
                  </span>
                </td>
                <td className="py-3 px-2">
                  <span className="inline-flex items-center px-3 py-2 text-sm text-gray-800">
                    {item.processType?.name || "N/A"}
                  </span>
                </td>
                <td className="py-3 px-2">{item.region}</td>
                <td className="py-3 px-2">{formatCurrency(item.basePrice)}</td>
                <td className="py-3 px-2">
                  {formatDateFns(String(item.publicationDate))}
                </td>

                {/* OVERLAY */}
                <Overlay item={item} />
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
