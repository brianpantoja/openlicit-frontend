"use client";

import { useEffect, useState } from "react";
/*import { getDashboardData } from '../../lib/api';
import { useAuthStore } from '@/stores/auth.store';*/
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { Card } from "@/components/ui/cards";
import {
  File,
  BadgeCheck,
  CircleX,
  Bell,
  Clock,
  FileCheck,
} from "lucide-react";

/*export default function DashboardPage() {
  const [data, setData] = useState<{ stats: { totalUsers: number; activeUsers: number } } | null>(null);
  const { user, fetchUser } = useAuthStore();

  useEffect(() => {
    // al montar, nos aseguramos de tener el user
    fetchUser();

    // pedimos los datos del dashboard
    getDashboardData().then(setData).catch(() => {
      setData(null);
    });
  }, [fetchUser]);
}
  if (!user) {
    return <p className="p-6">No estás autenticado. Redirigiendo...</p>;
  }

  if (!data) {
    return <p className="p-6">Cargando datos del dashboard...</p>;
  } */

async function getDashboardData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        stats: {
          contractStats: {
            total: 256,
            enCurso: 78,
            cerrados: 152,
            aplicados: 115,
            ganados: 45,
            perdidos: 70,
            monto: "$1.2M",
          },
        },
        contractsBySector: [
          { sector: "Construcción", cantidad: 20 },
          { sector: "Software", cantidad: 80 },
          { sector: "Educativo", cantidad: 60 },
          { sector: "Logística", cantidad: 25 },
        ],
        contractsDistribution: [
          { name: "Adjudicados", value: 60 },
          { name: "Activos", value: 40 },
          { name: "Cerrados", value: 20 },
        ],
        evolutionData: [
          { año: "2020", aplicados: 40, adjudicados: 10 },
          { año: "2021", aplicados: 50, adjudicados: 25 },
          { año: "2022", aplicados: 90, adjudicados: 50 },
          { año: "2023", aplicados: 120, adjudicados: 80 },
          { año: "2024", aplicados: 160, adjudicados: 100 },
          { año: "2025", aplicados: 200, adjudicados: 140 },
        ],
      });
    }, 1000);
  });
}
export default function DashboardPage() {
  const [data, setData] = useState<{
    contractStats: {
      total: number;
      enCurso: number;
      cerrados: number;
      aplicados: number;
      ganados: number;
      perdidos: number;
      monto: string;
    };
    contractsBySector: { sector: string; cantidad: number }[];
    contractsDistribution: { name: string; value: number }[];
    evolutionData: { mes: string; valor: number }[];
  } | null>(null);

  // const { user, fetchUser } = useAuthStore(); // Si tienes autenticación

  useEffect(() => {
    // fetchUser(); // si manejas usuario autenticado
    getDashboardData()
      .then((res) => setData(res as any))
      .catch(() => setData(null));
  }, []);

  if (!data) {
    return <p className="p-6 text-teal-900">Cargando datos del dashboard...</p>;
  }

  const COLORS = ["#054f5b", "#0694a2", "#15b0bd"];

  return (
    <div className="p-6 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-teal-900">Dashboard</h1>

      <div className="grid grid-col-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        <Card className="flex flex-col items-center justify-center text-center p-5 bg-teal-50 hover:bg-teal-100 transition-colors h-40 rounded-xl">
          <File className="text-teal-600 mb-3" size={28} />
          <p className="text-2xl font-bold text-teal-900">256</p>
          <p className="text-sm text-teal-600 font-medium mt-1">
            Total de Contratos
          </p>
        </Card>

        <Card className="flex flex-col items-center justify-center text-center p-5 bg-teal-50 hover:bg-teal-100 transition-colors h-40 rounded-xl">
          <Clock className="text-teal-600 mb-3" size={28} />
          <p className="text-2xl font-bold text-teal-900">78</p>
          <p className="text-sm text-teal-600 font-medium mt-1">
            Contratos en Curso
          </p>
        </Card>

        <Card className="flex flex-col items-center justify-center text-center p-6 bg-teal-50 hover:bg-teal-100 transition-colors rounded-2xl h-40">
          <div className="flex flex-col items-center justify-center space-y-2">
            <CircleX className="text-teal-600" size={28} />
            <p className="text-2xl font-bold text-teal-900">152</p>
            <p className="text-sm text-teal-600 font-medium">
              Contratos Cerrados
            </p>
          </div>
        </Card>
        <Card className="flex flex-col items-center justify-center text-center p-6 bg-teal-50 hover:bg-teal-100 transition-colors rounded-2xl h-40">
          <div className="flex flex-col items-center justify-center space-y-2">
            <FileCheck className="text-teal-600" size={28} />
            <p className="text-2xl font-bold text-teal-900">115</p>
            <p className="text-sm text-teal-600 font-medium">
              Contratos Aplicados
            </p>
          </div>
        </Card>
        <Card className="flex flex-col items-center justify-center text-center p-6 bg-teal-50 hover:bg-teal-100 transition-colors rounded-2xl h-40">
          <div className="flex flex-col items-center justify-center space-y-2">
            <BadgeCheck className="text-teal-600" size={28} />
            <p className="text-2xl font-bold text-teal-900">45 / 70</p>
            <p className="text-sm text-teal-600 font-medium">
              Ganados / Perdidos
            </p>
          </div>
        </Card>
      </div>

      {/* Gráficas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-4 ">
          <h2 className="text-teal-900 font-semibold mb-2">
            Contratos por sector
          </h2>
          <div className="w-full flex justify-center">
            <div className=" w-[95%] min-w-[250px] aspect-[16/9] flex flex-col items-center">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={data.contractsBySector}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="sector"
                    tick={{
                      fill: "#0f172a",
                      fontSize: 12,
                      fontWeight: "bold",
                    }}
                  />
                  <YAxis
                    tick={{
                      fill: "#0f172a",
                      fontSize: 12,
                      fontWeight: "bold",
                    }}
                  />
                  <Tooltip />
                  <Bar
                    dataKey="cantidad"
                    fill="#0694a2"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        {/* Distribución de contratos */}
        <Card className="p-4 flex flex-col items-center justify-center">
          <h2 className="text-teal-900 font-semibold mb-2">
            Distribución de contratos
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={data.contractsDistribution}
                dataKey="value"
                nameKey="name"
                outerRadius={80}
                innerRadius={50}
                label
              >
                {data.contractsDistribution.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Gráfica de evolución */}
      <Card className="p-4 mt-6 ">
        <h2 className="text-teal-900 font-semibold mb-2">
          Evolución de Aplicaciones y Adjudicaciones
        </h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart
            data={data.evolutionData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="año"
              tick={{
                fill: "#0f172a",
                fontSize: 13,
                fontWeight: "bold",
              }}
            />
            <YAxis
              tick={{
                fill: "#0f172a",
                fontSize: 13,
                fontWeight: "bold",
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #bae6fd",
                borderRadius: "8px",
              }}
            />
            <Line
              type="monotone"
              dataKey="aplicados"
              stroke="#0d9488"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              name="Aplicaciones"
            />
            <Line
              type="monotone"
              dataKey="adjudicados"
              stroke="#0891b2"
              strokeWidth={3}
              strokeDasharray="5 5"
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              name="Adjudicados"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Actividad reciente*/}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
        <Card className="p-4 mt-6 ">
          <h2 className="text-teal-900 font-semibold mb-3">
            Actividad Reciente
          </h2>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm bg-teal-100 p-2 rounded-lg">
              <span className="text-teal-300 font-semibold">
                <File className="text-teal-600" />
              </span>
              Aplicaste a “Actualización de infraestructura TI”.
            </li>

            <li className="flex items-center gap-2 text-sm bg-teal-100 p-2 rounded-lg">
              <span className="text-green-600 font-semibold">
                <BadgeCheck className="text-green-500" />
              </span>
              Ganaste el contrato para suministro de equipo médico.
            </li>

            <li className="flex items-center gap-2 text-sm bg-red-100 p-2 rounded-lg">
              <span className="text-red-600 font-semibold">
                <CircleX className="text-red-600" />
              </span>
              Perdiste el contrato para construcción de Nueva Biblioteca.
            </li>
          </ul>
        </Card>

        <Card className="p-4 mt-6">
          <h2 className="text-teal-900 font-semibold mb-3">
            Alertas y Notificaciones
          </h2>

          <ul className="space-y-2">
            <li className="flex items-start gap-2 bg-teal-100 p-2 rounded-lg text-sm">
              <Bell className="text-teal-600 mt-0.5" size={18} />
              <div>
                El contrato “Actualización de infraestructura TI” cierra pronto.
                <span className="block text-xs text-gray-500">
                  Hace 15 minutos
                </span>
              </div>
            </li>

            <li className="flex items-start gap-2 bg-teal-100 p-2 rounded-lg text-sm">
              <File className="text-teal-600 mt-0.5" size={18} />
              <div>
                Nuevo contrato en la categoría “Tecnología” publicado.
                <span className="block text-xs text-gray-500">Hace 1 hora</span>
              </div>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
