"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/features/auth/useAdminAuth";
import { Sidebar } from "@/components/admin/Sidebar";
import { Header } from "@/components/admin/Header";
import { LoadingState, ErrorState } from "@/components/ui/States";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { loading, firebaseUser, adminUser, error } = useAdminAuth();

  useEffect(() => {
    if (!loading && !firebaseUser) router.replace("/admin/login");
  }, [loading, firebaseUser, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <LoadingState label="Verificando sesión…" />
      </div>
    );
  }

  if (!firebaseUser) return null;

  if (error || !adminUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black px-6">
        <ErrorState title="Sin acceso" description={error ?? "No se pudo cargar tu perfil administrativo."} />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header adminUser={adminUser} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
