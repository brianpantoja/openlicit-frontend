"use client";

import { useEffect, useState } from "react";
import { Card } from "@/shared/ui/cards";
import {
  FileText,
  Eye,
  Bookmark,
  TrendingUp,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  Folder,
  Search,
  BarChart3,
} from "lucide-react";
import { useTracking } from "@/shared/hooks/use-tracking";
import { TrackingResponse, TrackingStatus } from "@/core/types/tracking";
import { useQuery } from "@tanstack/react-query";
import { trackingService } from "@/core/services/tracking.service";

// Tipos para los datos del dashboard
interface DashboardStats {
  totalTrackings: number;
  activeTrackings: number;
  favoriteTrackings: number;
  finishedTrackings: number;
  recentActivity: Array<{
    id: number;
    title: string;
    type: "new_tracking" | "status_change" | "favorite" | "note_added";
    date: string;
    processTitle: string;
  }>;
  sectors: Array<{
    sector: string;
    count: number;
  }>;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const { trackings, trackingsQuery } = useTracking();

  const { data } = useQuery<TrackingResponse, Error>({
    queryKey: ["trackings"],
    queryFn: () => {
      return trackingService.getTrackings();
    },
  });
  console.log(data);

  useEffect(() => {
    if (trackingsQuery.isSuccess) {
      // Calcular estadísticas basadas en los seguimientos reales
      const totalTrackings = trackings.length;
      const activeTrackings = trackings.filter(
        (t) => t.status === TrackingStatus.ACTIVE
      ).length;
      const favoriteTrackings = trackings.filter((t) => t.isFavorite).length;
      const finishedTrackings = trackings.filter(
        (t) => t.status === TrackingStatus.FINISHED
      ).length;

      // Simular sectores (en un caso real, esto vendría de tu API)
      const sectors = [
        {
          sector: "Tecnología",
          count: trackings.filter(
            (t) =>
              t.processData?.title?.toLowerCase().includes("software") ||
              t.processData?.title?.toLowerCase().includes("ti") ||
              t.processData?.title?.toLowerCase().includes("tecnolog")
          ).length,
        },
        {
          sector: "Construcción",
          count: trackings.filter(
            (t) =>
              t.processData?.title?.toLowerCase().includes("construc") ||
              t.processData?.title?.toLowerCase().includes("obra")
          ).length,
        },
        {
          sector: "Salud",
          count: trackings.filter(
            (t) =>
              t.processData?.title?.toLowerCase().includes("salud") ||
              t.processData?.title?.toLowerCase().includes("médic") ||
              t.processData?.title?.toLowerCase().includes("hospital")
          ).length,
        },
        {
          sector: "Educación",
          count: trackings.filter(
            (t) =>
              t.processData?.title?.toLowerCase().includes("educ") ||
              t.processData?.title?.toLowerCase().includes("escuela") ||
              t.processData?.title?.toLowerCase().includes("universidad")
          ).length,
        },
      ].filter((sector) => sector.count > 0);

      // Actividad reciente simulada
      const recentActivity = trackings.slice(0, 5).map((tracking) => ({
        id: tracking.id,
        title: `Seguimiento ${tracking.processData?.title?.substring(
          0,
          30
        )}...`,
        type: "new_tracking" as const,
        date: new Date(tracking.createdAt).toLocaleDateString(),
        processTitle: tracking.processData?.title || "Proceso sin título",
      }));

      setStats({
        totalTrackings,
        activeTrackings,
        favoriteTrackings,
        finishedTrackings,
        sectors,
        recentActivity,
      });
      setLoading(false);
    }
  }, [trackings, trackingsQuery.isSuccess]);

  if (loading) {
    return (
      <div className="p-6 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-teal-700">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="p-6 min-h-screen">
        <p className="text-teal-900">
          No se pudieron cargar los datos del dashboard.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-teal-900 mb-2">Dashboard</h1>
          <p className="text-teal-600">
            Resumen de tus procesos y seguimientos
          </p>
        </div>

        {/* PRIMERA FILA: Tarjetas de estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-white border-l-4 border-l-teal-500 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-teal-900">
                  {stats.totalTrackings}
                </p>
                <p className="text-sm text-teal-600 font-medium">
                  Total Seguimientos
                </p>
              </div>
              <div className="p-3 bg-teal-100 rounded-full">
                <Eye className="text-teal-600" size={24} />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white border-l-4 border-l-green-500 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-teal-900">
                  {stats.activeTrackings}
                </p>
                <p className="text-sm text-teal-600 font-medium">Activos</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <TrendingUp className="text-green-600" size={24} />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white border-l-4 border-l-yellow-500 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-teal-900">
                  {stats.favoriteTrackings}
                </p>
                <p className="text-sm text-teal-600 font-medium">Favoritos</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Bookmark className="text-yellow-600" size={24} />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-teal-900">
                  {stats.finishedTrackings}
                </p>
                <p className="text-sm text-teal-600 font-medium">Finalizados</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <CheckCircle className="text-blue-600" size={24} />
              </div>
            </div>
          </Card>
        </div>

        {/* SEGUNDA FILA: Contenido principal en 2 columnas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Columna izquierda - Más ancha para contenido principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Sectores */}
            <Card className="p-6 bg-white shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <BarChart3 className="text-teal-600" size={24} />
                <h2 className="text-xl font-semibold text-teal-900">
                  Sectores Seguidos
                </h2>
              </div>

              {stats.sectors.length > 0 ? (
                <div className="space-y-4">
                  {stats.sectors.map((sector) => (
                    <div
                      key={sector.sector}
                      className="flex items-center justify-between p-3 bg-teal-50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
                        <span className="text-teal-800 font-medium">
                          {sector.sector}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-24 bg-teal-200 rounded-full h-2">
                          <div
                            className="bg-teal-500 h-2 rounded-full transition-all duration-500"
                            style={{
                              width: `${
                                (sector.count /
                                  Math.max(
                                    ...stats.sectors.map((s) => s.count)
                                  )) *
                                100
                              }%`,
                            }}
                          ></div>
                        </div>
                        <span className="text-teal-900 font-bold w-8 text-right">
                          {sector.count}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-teal-600 bg-teal-50 rounded-lg">
                  <Folder className="mx-auto mb-3 text-teal-400" size={48} />
                  <p className="font-medium">
                    No hay datos de sectores disponibles
                  </p>
                  <p className="text-sm mt-1">
                    Comienza a seguir procesos para ver estadísticas
                  </p>
                </div>
              )}
            </Card>

            {/* Actividad Reciente */}
            <Card className="p-6 bg-white shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="text-teal-600" size={24} />
                <h2 className="text-xl font-semibold text-teal-900">
                  Actividad Reciente
                </h2>
              </div>

              {stats.recentActivity.length > 0 ? (
                <div className="space-y-3">
                  {stats.recentActivity.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start gap-4 p-3 bg-gray-50 rounded-lg border border-gray-200"
                    >
                      <div className="p-2 bg-teal-100 rounded-full mt-1 flex-shrink-0">
                        <FileText className="text-teal-600" size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-teal-900 font-medium text-sm truncate">
                          {activity.processTitle}
                        </p>
                        <p className="text-gray-600 text-xs mt-1">
                          Agregado el {activity.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-teal-600 bg-teal-50 rounded-lg">
                  <FileText className="mx-auto mb-3 text-teal-400" size={48} />
                  <p className="font-medium">No hay actividad reciente</p>
                  <p className="text-sm mt-1">
                    Tus nuevas acciones aparecerán aquí
                  </p>
                </div>
              )}
            </Card>
          </div>

          {/* Columna derecha - Sidebar de acciones y alertas */}
          <div className="space-y-6">
            {/* Acciones Rápidas */}
            <Card className="p-6 bg-white shadow-sm">
              <h2 className="text-xl font-semibold text-teal-900 mb-4">
                Acciones Rápidas
              </h2>
              <div className="space-y-3">
                <a
                  href="/dashboard/process"
                  className="flex items-center gap-3 p-3 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors group"
                >
                  <div className="p-2 bg-teal-100 rounded-lg group-hover:bg-teal-200 transition-colors">
                    <Search className="text-teal-600" size={20} />
                  </div>
                  <span className="text-teal-700 font-medium">
                    Buscar Procesos
                  </span>
                </a>
                <a
                  href="/dashboard/tracking"
                  className="flex items-center gap-3 p-3 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors group"
                >
                  <div className="p-2 bg-teal-100 rounded-lg group-hover:bg-teal-200 transition-colors">
                    <Eye className="text-teal-600" size={20} />
                  </div>
                  <span className="text-teal-700 font-medium">
                    Ver Seguimientos
                  </span>
                </a>
                <a
                  href="/dashboard/folder"
                  className="flex items-center gap-3 p-3 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors group"
                >
                  <div className="p-2 bg-teal-100 rounded-lg group-hover:bg-teal-200 transition-colors">
                    <Folder className="text-teal-600" size={20} />
                  </div>
                  <span className="text-teal-700 font-medium">
                    Mis Carpetas
                  </span>
                </a>
              </div>
            </Card>

            {/* Alertas y Estado */}
            <Card className="p-6 bg-white shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="text-teal-600" size={24} />
                <h2 className="text-xl font-semibold text-teal-900">
                  Estado del Sistema
                </h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <CheckCircle
                    className="text-green-600 flex-shrink-0"
                    size={20}
                  />
                  <div>
                    <p className="text-green-800 font-medium text-sm">
                      Sistema Operativo
                    </p>
                    <p className="text-green-600 text-xs">
                      Todos los servicios funcionando
                    </p>
                  </div>
                </div>

                {stats.activeTrackings > 0 ? (
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <Calendar
                      className="text-blue-600 flex-shrink-0"
                      size={20}
                    />
                    <div>
                      <p className="text-blue-800 font-medium text-sm">
                        {stats.activeTrackings} procesos activos
                      </p>
                      <p className="text-blue-600 text-xs">
                        Revisa tus seguimientos
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <FileText
                      className="text-gray-600 flex-shrink-0"
                      size={20}
                    />
                    <div>
                      <p className="text-gray-800 font-medium text-sm">
                        Sin procesos activos
                      </p>
                      <p className="text-gray-600 text-xs">
                        Comienza a seguir procesos
                      </p>
                    </div>
                  </div>
                )}

                {stats.favoriteTrackings > 0 && (
                  <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <Bookmark
                      className="text-yellow-600 flex-shrink-0"
                      size={20}
                    />
                    <div>
                      <p className="text-yellow-800 font-medium text-sm">
                        {stats.favoriteTrackings} favoritos
                      </p>
                      <p className="text-yellow-600 text-xs">
                        Procesos destacados
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
