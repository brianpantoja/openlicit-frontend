export interface DashboardLink {
  href: string;
  label: string;
  isDivider?: boolean; // para agregar separador visual
}

export const DASHBOARD_LINKS: DashboardLink[] = [
  { href: '/company-profile', label: 'Perfil Empresa' },
  { href: '/seguimientos', label: 'Mis Seguimientos' },
  { href: '/carpetas', label: 'Carpetas' },
  { href: '/mensajes', label: 'Mensajes' },
  /* { href: '/usuarios', label: 'Usuarios' }, */
  { href: '/contratos-aplicados', label: 'Contratos Aplicados' },
  { href: '#', label: '', isDivider: true }, // separador
  { href: '/documentos', label: 'Documentos' },
  { href: '/ayuda', label: 'Ayuda' },
];
