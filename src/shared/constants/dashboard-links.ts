export interface DashboardLink {
  href: string;
  label: string;
  isDivider?: boolean; // para agregar separador visual
}

export const DASHBOARD_LINKS: DashboardLink[] = [
  /* { href: '/company-profile', label: 'Perfil Empresa' }, */
  { href: '/dashboard', label: 'Inicio' }, 
  { href: '/dashboard/process', label: 'Busqueda Procesos' }, 
  { href: '/dashboard/tracking', label: 'Mis Seguimientos' },
 /*  { href: '/dashboard/carpetas', label: 'Carpetas' }, */
 /*  { href: '/mensajes', label: 'Mensajes' }, */

  /* { href: '/contratos-aplicados', label: 'Contratos Aplicados' }, */
  { href: '#', label: '', isDivider: true }, // separador
 /*  { href: '/documentos', label: 'Documentos' }, */
  { href: 'dashboard/help', label: 'Ayuda' },
];
