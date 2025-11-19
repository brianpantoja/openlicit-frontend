// src/app/layout.tsx
import type { ReactNode } from "react";
import "./styles/globals.css";
import ClientProviders from "@/core/providers/ClientProviders";

export const metadata = {
  title: "OpenLicit",
  description: "Plataforma de automatización de procesos públicos",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
