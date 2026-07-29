"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";
import { useAdminAuth } from "@/features/auth/useAdminAuth";
import type { AuditLog } from "@/types/firestore";

export default function AdminAuditoriaPage() {
  const { adminUser } = useAdminAuth();
  const [state, setState] = useState<
    { kind: "loading" } | { kind: "error"; message: string } | { kind: "ready"; logs: AuditLog[] }
  >({ kind: "loading" });

  useEffect(() => {
    if (!adminUser) return;
    getDocs(query(collection(db, "auditLogs"), orderBy("timestamp", "desc"), limit(50)))
      .then((snap) => {
        setState({ kind: "ready", logs: snap.docs.map((d) => ({ id: d.id, ...d.data() }) as AuditLog) });
      })
      .catch(() => setState({ kind: "error", message: "No se pudo cargar la auditoría." }));
  }, [adminUser]);

  if (adminUser && adminUser.role !== "super_admin") {
    return (
      <>
        <PageHeader title="Auditoría" />
        <ErrorState title="Sin acceso" description="Solo Super Admin puede ver el registro de auditoría." />
      </>
    );
  }

  return (
    <>
      <PageHeader title="Auditoría" description="Últimas 50 acciones administrativas registradas." />

      {state.kind === "loading" && <LoadingState label="Cargando…" />}
      {state.kind === "error" && <ErrorState description={state.message} />}
      {state.kind === "ready" && state.logs.length === 0 && (
        <EmptyState title="Sin actividad registrada" />
      )}
      {state.kind === "ready" && state.logs.length > 0 && (
        <div className="flex flex-col gap-2">
          {state.logs.map((log) => (
            <Card key={log.id} className="p-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono text-white">{log.action}</span>
                <span className="text-xs text-gray-dim">{log.entity}/{log.entityId.slice(0, 8)}</span>
              </div>
              <p className="mt-1 text-xs text-gray-dim">Actor: {log.actorId}</p>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
