import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Wallet,
  FileText,
  Calendar,
  UserCog,
  Trophy,
  BarChart3,
  Swords,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export interface AdminNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const adminNavItems: AdminNavItem[] = [
  { href: "/admin", label: "Resumen", icon: LayoutDashboard },
  { href: "/admin/alumnos", label: "Alumnos", icon: Users },
  { href: "/admin/inscripciones", label: "Inscripciones", icon: ClipboardList },
  { href: "/admin/pagos", label: "Pagos", icon: Wallet },
  { href: "/admin/contenido", label: "Contenido", icon: FileText },
  { href: "/admin/servicios", label: "Disciplinas", icon: Swords },
  { href: "/admin/horarios", label: "Horarios", icon: Calendar },
  { href: "/admin/instructores", label: "Instructores", icon: UserCog },
  { href: "/admin/logros", label: "Logros", icon: Trophy },
  { href: "/admin/estadisticas", label: "Estadísticas", icon: BarChart3 },
  { href: "/admin/auditoria", label: "Auditoría", icon: ShieldCheck },
];
