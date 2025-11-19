// src/shared/components/dashboard/SidebarProcesos.tsx
import Link from "next/link";
import { House, Search, Eye, HelpCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/shared/ui/tooltip";
/* import {Folder, FileText,} from "lucide-react"
 */
export default function SidebarProcesos() {
  const menuItems = [
    { label: "Inicio", icon: <House size={20} />, path: "/dashboard" },
    {
      label: "Busqueda Procesos",
      icon: <Search size={20} />,
      path: "/dashboard/process",
    },
    {
      label: "Mis seguimientos",
      icon: <Eye size={20} />,
      path: "/dashboard/tracking",
    },
    /*  { label: "Carpetas", icon: <Folder size={20} />, path: "/dashboard/folder" },
    { label: "Documentos", icon: <FileText size={20} />, path: "/docs" }, */
    { label: "Ayuda", icon: <HelpCircle size={20} />, path: "/ayuda" },
  ];

  return (
    <TooltipProvider>
      <div className="min-h-screen w-20 bg-linear-to-b from-[#014452] to-teal-800 text-white flex flex-col py-6 gap-4">
        {/* MENU */}
        <nav className="flex flex-col gap-2 px-3 mt-5">
          {menuItems.map(({ label, icon, path }) => (
            <Tooltip key={label}>
              <TooltipTrigger asChild>
                <Link
                  href={path}
                  className="
                    flex justify-center items-center
                    p-3 rounded-lg
                    hover:bg-teal-800 transition-colors
                  "
                >
                  {icon}
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">{label}</TooltipContent>
            </Tooltip>
          ))}
        </nav>
      </div>
    </TooltipProvider>
  );
}
