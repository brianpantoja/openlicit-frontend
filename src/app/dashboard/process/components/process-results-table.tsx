// src/app/dashboard/process/components/process-results-table.tsx
"use client";

import { ProcesoResponse } from "@/core/types/process";
import {
  formatCurrency,
  formatDate,
} from "@/shared/utilities/process-formatters";
import { ProcessPagination } from "./process-pagination";
import { useRouter } from "next/navigation";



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
              <th className="py-3 px-2 text-center font-semibold">Acción</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-teal-100 text-gray-800 bg-white">
            {resultados.map((item, index) => (
              <tr
                key={`${item.processId}-${index}`}
                onClick={() => router.push(`/dashboard/process/Detalle?processId=${item.processId}`)}
                className="hover:bg-teal-50 transition duration-150 ease-in-out text-center cursor-pointer"
              >
                <td className="py-3 px-2 font-semibold text-teal-800">
                  {item.entity}
                </td>
                <td className="py-3 px-2">{item.reference}</td>
                <td className="py-3 px-2">{item.title}</td>
                <td className="py-3 px-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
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
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    {item.processType?.name || "N/A"}
                  </span>
                </td>
                <td className="py-3 px-2">{item.region}</td>
                <td className="py-3 px-2">{formatCurrency(item.basePrice)}</td>
                <td className="py-3 px-2">
                  {formatDate(item.publicationDate)}
                </td>
                <td className="py-3 px-2">
                  <a
                    href={`/dashboard/process/${item.processId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-medium 
                   px-4 py-1.5 rounded-md shadow-sm transition duration-200 inline-block"
                  >
                    Ver en SECOP
                  </a>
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
