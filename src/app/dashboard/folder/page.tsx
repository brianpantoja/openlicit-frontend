"use client";

import {
  Eye,
  FolderPen,
  Trash2,
  FolderPlus,
  FolderClosed,
} from "lucide-react";

export default function CarpetaPage() {
  const carpetas = [
    {
      nombre: "Educación",
      descripcion: "Contratos del sector educativo",
      contratos: 8,
      actualizado: "Hace 2 días",
    },
    {
      nombre: "Tecnología",
      descripcion: "Contratos relacionados con TI",
      contratos: 10,
      actualizado: "Hace 3 días",
    },
    {
      nombre: "Salud",
      descripcion: "Contratos en el ámbito sanitario",
      contratos: 2,
      actualizado: "Hace 1 día",
    },
    {
      nombre: "Software",
      descripcion: "Contrato de desarrollo de software",
      contratos: 20,
      actualizado: "Hace 5 días",
    },
    {
      nombre: "Infraestructura",
      descripcion: "Contratos relacionados con obras civiles y construcción",
      contratos: 10,
      actualizado: "Hace 10 días",
    },
    {
      nombre: "Agricultura",
      descripcion: "Contratos destinados al fortalecimiento del sector agropecuario",
      contratos: 15,
      actualizado: "Hace 5 días",
    },

  ];

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-10 py-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between max-w-6xl mx-auto gap-4 mb-8">
        <h1 className="text-3xl font-bold text-teal-900 mb-10">Mis carpetas</h1>

        <button className="bg-teal-800 hover:bg-teal-700 text-white font-semibold px-5 py-2 rounded-lg flex items-center justify-center gap-2 w-full sm:w-auto transition-transform duration-300 transform hover:scale-110">
          <FolderPlus size={18} /> Nuevo
        </button>
      </div>

      {/* Grid de carpetas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {carpetas.map((carpeta, index) => (
          <div
            key={index}
            className="bg-teal-800 text-white p-6 rounded-xl shadow-md flex flex-col justify-between hover:shadow-lg transition-shadow min-h-[200px]"
          >
            <div className="flex flex-col justify-between grow">
              <div>
                <h2 className="font-semibold text-lg mb-1 flex items-center gap-2 flex-wrap">
                  <FolderClosed size={20} className="text-teal-300 shrink-0" />
                  <span>{carpeta.nombre}</span>
                </h2>
                <p className="text-sm word-break">{carpeta.descripcion}</p>
                <p className="text-sm font-medium mt-3">
                  {carpeta.contratos} contratos
                </p>
                <p className="text-xs text-teal-200">
                  Última actualización: {carpeta.actualizado}
                </p>
              </div>
            </div>

            <hr className="border-t border-gray-300 my-4" />

            <div className="flex justify-end gap-4 flex-wrap mt-auto">
              <button
                title="Ver"
                className="hover:text-teal-300 transition-transform transform hover:-translate-y-1 duration-300"
              >
                <Eye size={18} className="w-5 h-5" />
              </button>
              <button
                title="Editar"
                className="hover:text-teal-300 transition-transform transform hover:-translate-y-1 duration-300"
              >
                <FolderPen size={18} className="w-5 h-5" />
              </button>
              <button
                title="Eliminar"
                className="hover:text-teal-300 transition-transform transform hover:-translate-y-1 duration-300"
              >
                <Trash2 size={18} className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
