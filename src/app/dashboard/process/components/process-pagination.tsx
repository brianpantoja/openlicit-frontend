// src/app/dashboard/process/components/process-pagination.tsx
"use client";

interface ProcessPaginationProps {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  onPageChange: (page: number) => void;
}

export const ProcessPagination = ({ 
  pagination, 
  onPageChange 
}: ProcessPaginationProps) => {
  const { page, totalPages, total } = pagination;

  const renderPageNumbers = () => {
    const pages = [];
    const currentPage = page;

    // Siempre mostrar página 1
    if (currentPage > 2) {
      pages.push(1);
      if (currentPage > 3) {
        pages.push("...");
      }
    }

    // Páginas alrededor de la actual
    const startPage = Math.max(1, currentPage - 1);
    const endPage = Math.min(totalPages, currentPage + 1);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    // Siempre mostrar última página si hay espacio
    if (currentPage < totalPages - 1) {
      if (currentPage < totalPages - 2) {
        pages.push("...");
      }
      if (!pages.includes(totalPages)) {
        pages.push(totalPages);
      }
    }

    return pages.map((pageNum, index) =>
      pageNum === "..." ? (
        <span
          key={`ellipsis-${index}`}
          className="px-2 py-1 text-gray-500 text-sm"
        >
          ...
        </span>
      ) : (
        <button
          key={pageNum}
          onClick={() => onPageChange(pageNum as number)}
          className={`px-3 py-2 rounded-md border text-sm font-medium transition-colors min-w-[40px] ${
            page === pageNum
              ? "border-teal-500 bg-teal-500 text-white shadow-sm"
              : "border-gray-300 text-gray-700 hover:bg-teal-50 hover:border-teal-300"
          }`}
        >
          {pageNum}
        </button>
      )
    );
  };

  return (
    <div className="flex flex-col sm:flex-row justify-center items-center gap-3 p-4 bg-gray-50 border-t border-teal-100 rounded-b-xl">
      <div className="flex items-center gap-1 flex-wrap justify-center">
        {/* Botón Anterior */}
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="px-3 py-2 rounded-md border border-teal-300 text-teal-700 hover:bg-teal-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium transition-colors"
        >
          ← Anterior
        </button>

        {/* Números de página */}
        {renderPageNumbers()}

        {/* Botón Siguiente */}
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className="px-3 py-2 rounded-md border border-teal-300 text-teal-700 hover:bg-teal-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium transition-colors"
        >
          Siguiente →
        </button>
      </div>

      {/* Información de paginación */}
      <div className="text-sm text-gray-600 text-center">
        Página{" "}
        <span className="font-semibold text-teal-700">
          {page}
        </span>{" "}
        de{" "}
        <span className="font-semibold text-teal-700">
          {totalPages}
        </span>{" "}
        •{" "}
        <span className="font-semibold text-teal-700">
          {total}
        </span>{" "}
        resultados totales
      </div>
    </div>
  );
};
