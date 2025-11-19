import { HelpCircle, Info, Settings, FileQuestion } from "lucide-react";

export default function HelpPage() {
  return (
    <div className="p-8 space-y-10">

      {/* Título */}
      <div>
        <h1 className="text-3xl font-bold text-teal-700 flex items-center gap-2">
          <HelpCircle className="h-8 w-8" />
          Centro de Ayuda
        </h1>
        <p className="text-gray-600">Guía rápida y preguntas frecuentes del sistema.</p>
      </div>

      {/* Guía Rápida */}
      <div className="border border-teal-300 rounded-xl p-5 shadow-sm bg-white">
        <div className="flex items-center gap-2 mb-4">
          <Info className="h-5 w-5 text-teal-700" />
          <h2 className="text-xl font-semibold text-teal-700">Guía Rápida</h2>
        </div>

        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li><b>Inicio:</b> panel principal del sistema.</li>
                    <li><b>Perfil de Empresa:</b> Edita tu información de la empresa.</li>

          <li><b>Búsqueda de Procesos:</b> buscar expedientes por número o nombre.</li>
          <li><b>Mis Seguimientos:</b> ver los procesos que sigues.</li>
          <li><b>Carpetas:</b> organiza procesos en grupos personalizados.</li>
          <li><b>Documentos:</b> sube o consulta archivos.</li>
        </ul>
      </div>

      {/* Manual Paso a Paso */}
      <div className="border border-teal-300 rounded-xl p-5 shadow-sm bg-white">
        <div className="flex items-center gap-2 mb-4">
          <Settings className="h-5 w-5 text-teal-700" />
          <h2 className="text-xl font-semibold text-teal-700">Manual Paso a Paso</h2>
        </div>

        <ol className="list-decimal ml-6 text-gray-700 space-y-2">
          <li>Entra al módulo desde el menú lateral.</li>
          <li>Usa los filtros para una información más específica.</li>
          <li>Selecciona un proceso para ver su detalle.</li>
          <li>Edita el estado o añade un seguimiento.</li>
          <li>Guarda y confirma la acción.</li>
        </ol>
      </div>

      {/* Preguntas Frecuentes (FAQ) */}
      <div className="border border-teal-300 rounded-xl p-5 shadow-sm bg-white">
        <div className="flex items-center gap-2 mb-4">
          <FileQuestion className="h-5 w-5 text-teal-700" />
          <h2 className="text-xl font-semibold text-teal-700">Preguntas Frecuentes</h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">

          <details className="border rounded-lg p-4">
            <summary className="cursor-pointer font-semibold text-gray-800">
              ¿Cómo agrego un nuevo seguimiento?
            </summary>
            <p className="mt-2 text-gray-600">
              Ve a <b>Mis Seguimientos</b> y haz clic en <b>Agregar Seguimiento</b>. Completa los datos y guarda.
            </p>
          </details>

          <details className="border rounded-lg p-4">
            <summary className="cursor-pointer font-semibold text-gray-800">
              ¿Cómo cambio el estado de un proceso?
            </summary>
            <p className="mt-2 text-gray-600">
              En <b>Mis Seguimientos</b> usa el menú desplegable y selecciona el nuevo estado.
            </p>
          </details>

          <details className="border rounded-lg p-4">
            <summary className="cursor-pointer font-semibold text-gray-800">
              ¿Dónde veo los documentos?
            </summary>
            <p className="mt-2 text-gray-600">
              En el módulo <b>Documentos</b> puedes ver, descargar y subir archivos.
            </p>
          </details>

        </div>
      </div>

    </div>
  );
}
