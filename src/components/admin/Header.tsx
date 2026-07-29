"use client";

import { LogOut } from "lucide-react";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase/client";
import { Badge } from "@/components/ui/Badge";
import { MobileNav } from "./MobileNav";
import type { AdminUser } from "@/types/firestore";

const roleLabels: Record<AdminUser["role"], string> = {
  super_admin: "Super Admin",
  sensei: "Sensei",
  staff: "Staff",
};

export function Header({ adminUser }: { adminUser: AdminUser }) {
  const router = useRouter();

  const onLogout = async () => {
    await signOut(auth);
    router.replace("/admin/login");
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-white/10 px-4 sm:px-6">
      <MobileNav />
      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 sm:flex">
          <span className="text-sm text-white">{adminUser.displayName || adminUser.email}</span>
          <Badge variant="outline">{roleLabels[adminUser.role]}</Badge>
        </div>
        <button
          onClick={onLogout}
          aria-label="Cerrar sesión"
          className="flex items-center gap-1.5 text-sm text-gray hover:text-white"
        >
          <LogOut className="size-4" /> Salir
        </button>
      </div>
    </header>
  );
}
