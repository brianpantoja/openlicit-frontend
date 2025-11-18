// src/app/dashboard/tracking/page.tsx
"use client";

import { useState, useMemo } from "react";
import {
  Star,
  Trash2,
  Eye,
  Bookmark,
  Search,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { useTracking } from "@/shared/hooks/use-tracking";
import { Tracking, TrackingStatus } from "@/core/types/tracking";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { formatDate } from "@/shared/utilities/process-formatters";
import { useRouter } from "next/navigation";

// Función auxiliar para formatear fechas desde string
const formatDateString = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return formatDate(date);
  } catch {
    return "Fecha inválida";
  }
};

// Función para construir los parámetros de la URL de detalles
const buildDetailUrl = (tracking: Tracking): string => {
  const params = new URLSearchParams();

  // Parámetro principal
  params.append("processId", tracking.processId);

  // Datos del proceso para la página de detalles
  if (tracking.processData) {
    const pd = tracking.processData;

    if (pd.title) params.append("nombre_del_procedimiento", pd.title);
    if (pd.reference) params.append("referencia_del_proceso", pd.reference);
    if (pd.description)
      params.append("descripci_n_del_procedimiento", pd.description);
    if (pd.entity) params.append("entidad", pd.entity);
    if (pd.region) params.append("departamento_entidad", pd.region);
    if (pd.basePrice) params.append("precio_base", pd.basePrice.toString());
    if (pd.publicationDate)
      params.append("fecha_de_publicacion_del", pd.publicationDate);
    if (pd.offerReceptionDate)
      params.append("fecha_de_recepcion_de", pd.offerReceptionDate);
    if (pd.estimatedOpeningDate)
      params.append("fecha_de_apertura_de_respuesta", pd.estimatedOpeningDate);
    if (pd.contractingMode)
      params.append("modalidad_de_contratacion", pd.contractingMode);
    if (pd.entityNit) params.append("nit_entidad", pd.entityNit);
    if (pd.entityCity) params.append("ciudad_entidad", pd.entityCity);
    if (pd.entityOrder) params.append("ordenentidad", pd.entityOrder);
    if (pd.phase) params.append("fase", pd.phase);
    if (pd.duration) params.append("duracion", pd.duration.toString());
    if (pd.durationUnit) params.append("unidad_de_duracion", pd.durationUnit);
    if (pd.contractType) params.append("tipo_de_contrato", pd.contractType);
    if (pd.procedureState)
      params.append("estado_del_procedimiento", pd.procedureState);
    if (pd.adjudicated)
      params.append("adjudicado", pd.adjudicated ? "Si" : "No");
    if (pd.adjudicatedValue)
      params.append("valor_total_adjudicacion", pd.adjudicatedValue.toString());
    if (pd.adjudicatedDate)
      params.append("fecha_adjudicacion", pd.adjudicatedDate);
    if (pd.providersWithOffers)
      params.append(
        "proveedores_unicos_con",
        pd.providersWithOffers.toString()
      );
    if (pd.visualizations)
      params.append("visualizaciones_del", pd.visualizations.toString());
    if (pd.lotsNumber)
      params.append("numero_de_lotes", pd.lotsNumber.toString());

    // Estado y tipo
    if (pd.status) {
      params.append(
        "id_estado_del_procedimiento",
        pd.status.id?.toString() || ""
      );
      params.append("estado_del_procedimiento", pd.status.name || "");
    }

    if (pd.processType) {
      params.append("processTypeId", pd.processType.id?.toString() || "");
      params.append("tipo_de_contrato", pd.processType.name || "");
    }

    // UNSPSC
    if (pd.unspsc) {
      params.append("codigo_principal_de_categoria", pd.unspsc.code || "");
      params.append("unspscDesc", pd.unspsc.description || "");
    }

    // Enlace SECOP - manejar como objeto JSON
    if (pd.secopLink) {
      const secopObj = { url: pd.secopLink };
      params.append("urlproceso", JSON.stringify(secopObj));
    }
  }

  return `/dashboard/process/Detalle?${params.toString()}`;
};

export default function TrackingPage() {
  const [selectedStatus, setSelectedStatus] = useState<TrackingStatus | "all">(
    "all"
  );
  const [showFavorite, setShowFavorite] = useState<boolean | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingNotes, setEditingNotes] = useState<{
    id: number;
    notes: string;
  } | null>(null);
  const router = useRouter();

  const {
    trackings,
    updateTracking,
    deleteTracking,
    toggleFavorite,
    isUpdating,
    isDeleting,
    isTogglingFavorite,
    trackingsQuery,
  } = useTracking();

  // Filtrar seguimientos de forma memoizada
  const filteredTrackings = useMemo(() => {
    return trackings.filter((tracking: Tracking) => {
      const matchesStatus =
        selectedStatus === "all" || tracking.status === selectedStatus;
      const matchesFavorite =
        showFavorite === null || tracking.isFavorite === showFavorite;
      const matchesSearch =
        searchTerm === "" ||
        tracking.processData?.title
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        tracking.processData?.entity
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        tracking.personalNotes
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase());

      return matchesStatus && matchesFavorite && matchesSearch;
    });
  }, [trackings, selectedStatus, showFavorite, searchTerm]);

  const handleUpdateNotes = (tracking: Tracking): void => {
    if (editingNotes?.id === tracking.id) {
      updateTracking({
        id: tracking.id,
        updateDto: { personalNotes: editingNotes.notes },
      });
      setEditingNotes(null);
    } else {
      setEditingNotes({ id: tracking.id, notes: tracking.personalNotes || "" });
    }
  };

  const handleStopTracking = (
    trackingId: number,
    e: React.MouseEvent
  ): void => {
    e.stopPropagation();
    if (confirm("¿Estás seguro de que quieres dejar de seguir este proceso?")) {
      deleteTracking(trackingId);
    }
  };

  const getStatusDisplay = (status: TrackingStatus): string => {
    switch (status) {
      case TrackingStatus.ACTIVE:
        return "Activo";
      case TrackingStatus.FINISHED:
        return "Finalizado";
      case TrackingStatus.ARCHIVED:
        return "Archivado";
      default:
        return "Desconocido";
    }
  };

  const getStatusColor = (status: TrackingStatus): string => {
    switch (status) {
      case TrackingStatus.ACTIVE:
        return "bg-green-100 text-green-800";
      case TrackingStatus.FINISHED:
        return "bg-blue-100 text-blue-800";
      case TrackingStatus.ARCHIVED:
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleStatusChange = (
    trackingId: number,
    newStatus: TrackingStatus
  ): void => {
    updateTracking({
      id: trackingId,
      updateDto: { status: newStatus },
    });
  };

  // MODIFICADO: Ahora navega a la página de detalles
  const handleViewDetails = (
    tracking: Tracking,
    e?: React.MouseEvent
  ): void => {
    if (e) {
      e.stopPropagation(); // Prevenir que el click se propague a la tarjeta
    }
    const detailUrl = buildDetailUrl(tracking);
    router.push(detailUrl);
  };

  // MODIFICADO: Abrir SECOP en nueva pestaña
  const handleViewSecop = (tracking: Tracking, e: React.MouseEvent): void => {
    e.stopPropagation(); // Prevenir que el click se propague a la tarjeta
    if (tracking.processData?.secopLink) {
      window.open(
        tracking.processData.secopLink,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  if (trackingsQuery.isLoading) {
    return (
      <div className="flex min-h-screen bg-linear-to-br from-teal-50 via-white to-teal-100">
        <div className="flex-1 p-4 md:p-8 flex items-center justify-center">
          <div className="flex items-center gap-3">
            <Loader2 className="h-6 w-6 animate-spin text-teal-600" />
            <p className="text-teal-700 font-medium">
              Cargando seguimientos...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-linear-to-br from-teal-50 via-white to-teal-100">
      {/* --- CONTENIDO PRINCIPAL --- */}
      <div className="flex-1 p-4 md:p-8">
        <h1 className="text-teal-900 font-bold text-3xl mb-6">
          Mis Seguimientos
        </h1>

        {/* Estadísticas */}
        <div className="bg-teal-800 text-white rounded-xl p-6 md:p-8 mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8 w-full">
            <div className="flex flex-col sm:flex-row gap-8 text-center w-full lg:w-auto justify-center">
              <div>
                <p className="text-2xl font-bold">{trackings.length}</p>
                <p className="text-sm whitespace-nowrap">
                  Total de procesos <br /> seguidos
                </p>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-white sm:pl-8 sm:ml-4 pt-4 sm:pt-0">
                <p className="text-2xl font-bold">
                  {
                    trackings.filter(
                      (tracking: Tracking) => tracking.isFavorite
                    ).length
                  }
                </p>
                <p className="text-sm whitespace-nowrap">Favoritos</p>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-white sm:pl-8 sm:ml-4 pt-4 sm:pt-0">
                <p className="text-2xl font-bold">
                  {
                    trackings.filter(
                      (tracking: Tracking) =>
                        tracking.status === TrackingStatus.ACTIVE
                    ).length
                  }
                </p>
                <p className="text-sm whitespace-nowrap">Activos</p>
              </div>
            </div>

            {/* Filtros */}
            <div className="flex flex-wrap justify-center lg:justify-end items-center gap-4 w-full lg:w-auto">
              {/* Búsqueda */}
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Buscar en seguimientos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-teal-700 border-teal-600 text-white placeholder-teal-200"
                />
              </div>

              {/* Filtro Estado */}
              <div className="relative">
                <select
                  value={selectedStatus}
                  onChange={(e) =>
                    setSelectedStatus(e.target.value as TrackingStatus | "all")
                  }
                  className="bg-teal-700 px-4 py-2 rounded-lg text-white border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 appearance-none cursor-pointer"
                >
                  <option value="all">Todos los estados</option>
                  <option value={TrackingStatus.ACTIVE}>Activos</option>
                  <option value={TrackingStatus.FINISHED}>Finalizados</option>
                  <option value={TrackingStatus.ARCHIVED}>Archivados</option>
                </select>
              </div>

              {/* Filtro Favoritos */}
              <div className="relative">
                <select
                  value={
                    showFavorite === null ? "all" : showFavorite.toString()
                  }
                  onChange={(e) =>
                    setShowFavorite(
                      e.target.value === "all"
                        ? null
                        : e.target.value === "true"
                    )
                  }
                  className="bg-teal-700 px-4 py-2 rounded-lg text-white border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 appearance-none cursor-pointer"
                >
                  <option value="all">Todos</option>
                  <option value="true">Solo favoritos</option>
                  <option value="false">Sin favoritos</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de Seguimientos */}
        <div className="flex flex-col gap-4">
          {filteredTrackings.map((tracking: Tracking) => (
            <div
              key={tracking.id}
              onClick={() => handleViewDetails(tracking)}
              className="bg-white border border-teal-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                {/* Información del proceso */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h2 className="text-lg font-semibold text-teal-900 mb-1 group-hover:text-teal-700 transition-colors">
                        {tracking.processData?.title || "Proceso no disponible"}
                      </h2>
                      <p className="text-sm text-gray-600 mb-1">
                        {tracking.processData?.entity ||
                          "Entidad no disponible"}
                      </p>
                      <p className="text-xs text-gray-500">
                        ID: {tracking.processId} • Seguido desde:{" "}
                        {formatDateString(tracking.createdAt)}
                      </p>
                    </div>

                    {/* Estado y acciones rápidas */}
                    <div className="flex items-center gap-2 ml-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                          tracking.status
                        )}`}
                      >
                        {getStatusDisplay(tracking.status)}
                      </span>

                      {/* CORREGIDO: Botón de favorito con estrella */}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(tracking.id);
                        }}
                        disabled={isTogglingFavorite}
                        className="p-1 h-8 w-8"
                        type="button"
                      >
                        {isTogglingFavorite ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : tracking.isFavorite ? (
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ) : (
                          <Star className="h-4 w-4 text-gray-400" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Notas personales */}
                  <div className="mt-3">
                    {editingNotes?.id === tracking.id ? (
                      <div
                        className="flex gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Textarea
                          value={editingNotes.notes}
                          onChange={(e) =>
                            setEditingNotes({
                              ...editingNotes,
                              notes: e.target.value,
                            })
                          }
                          placeholder="Agregar notas personales..."
                          className="flex-1 text-sm"
                          rows={2}
                        />
                        <div className="flex flex-col gap-1">
                          <Button
                            size="sm"
                            onClick={() => handleUpdateNotes(tracking)}
                            disabled={isUpdating}
                            type="button"
                          >
                            {isUpdating ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              "Guardar"
                            )}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setEditingNotes(null)}
                            type="button"
                          >
                            Cancelar
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div
                        className="flex items-start gap-2 cursor-pointer group"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingNotes({
                            id: tracking.id,
                            notes: tracking.personalNotes || "",
                          });
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.stopPropagation();
                            setEditingNotes({
                              id: tracking.id,
                              notes: tracking.personalNotes || "",
                            });
                          }
                        }}
                        role="button"
                        tabIndex={0}
                      >
                        <Bookmark className="h-4 w-4 text-teal-600 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-600 group-hover:text-gray-800 flex-1">
                          {tracking.personalNotes ||
                            "Haz click para agregar notas..."}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Acciones */}
                <div
                  className="flex items-center gap-2 flex-shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Botón para ver detalles en la aplicación */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => handleViewDetails(tracking, e)}
                    type="button"
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    Detalles
                  </Button>

                  {/* Botón para ver en SECOP */}
                  {tracking.processData?.secopLink && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => handleViewSecop(tracking, e)}
                      type="button"
                    >
                      <ExternalLink className="h-4 w-4 mr-1" />
                      SECOP
                    </Button>
                  )}

                  <select
                    value={tracking.status}
                    onChange={(e) =>
                      handleStatusChange(
                        tracking.id,
                        e.target.value as TrackingStatus
                      )
                    }
                    className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  >
                    <option value={TrackingStatus.ACTIVE}>Activo</option>
                    <option value={TrackingStatus.FINISHED}>Finalizado</option>
                    <option value={TrackingStatus.ARCHIVED}>Archivado</option>
                  </select>

                  {/* CORREGIDO: Botón para dejar de seguir */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => handleStopTracking(tracking.id, e)}
                    disabled={isDeleting}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                    type="button"
                  >
                    {isDeleting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <Trash2 className="h-4 w-4 mr-1" />
                        Dejar de seguir
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {filteredTrackings.length === 0 && (
            <div className="text-center py-12 bg-teal-50 rounded-lg border border-teal-200">
              <Bookmark className="w-16 h-16 text-teal-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-600 mb-2">
                {trackings.length === 0
                  ? "No hay seguimientos"
                  : "No hay resultados"}
              </h3>
              <p className="text-gray-500 text-sm">
                {trackings.length === 0
                  ? "Comienza a seguir procesos desde la búsqueda para verlos aquí."
                  : "No hay seguimientos que coincidan con los filtros seleccionados."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
