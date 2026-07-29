"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";
import { useAdminAuth } from "@/features/auth/useAdminAuth";
import { listEnrollments, rejectEnrollment } from "@/services/enrollments.service";
import { activateStudentFromEnrollment } from "@/services/students.service";
import { useToast } from "@/components/ui/Toast";
import type { Enrollment } from "@/types/firestore";

type ViewState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; enrollments: Enrollment[] };

export default function AdminInscripcionesPage() {
  const { adminUser } = useAdminAuth();
  const { push } = useToast();
  const [view, setView] = useState<ViewState>({ kind: "loading" });
  const [actingId, setActingId] = useState<string | null>(null);

  const load = async () => {
    setView({ kind: "loading" });
    try {
      const enrollments = await listEnrollments("pending");
      setView({ kind: "ready", enrollments });
    } catch {
      setView({ kind: "error", message: "No se pudieron cargar las inscripciones." });
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDecision = async (enrollment: Enrollment, decision: "approve" | "reject") => {
    if (!adminUser) return;
    setActingId(enrollment.id);
    try {
      if (decision === "approve") {
        await activateStudentFromEnrollment(enrollment, adminUser.uid);
        push(`${enrollment.studentName} ahora es alumno activo.`, "success");
      } else {
        await rejectEnrollment(enrollment.id, adminUser.uid);
      }
      await load();
    } catch {
      push("No se pudo procesar la solicitud. Intenta de nuevo.", "error");
    } finally {
      setActingId(null);
    }
  };

  return (
    <>
      <PageHeader title="Inscripciones" description="Solicitudes pendientes de revisión." />

      {view.kind === "loading" && <LoadingState label="Cargando inscripciones…" />}

      {view.kind === "error" && (
        <ErrorState
          description={view.message}
          action={
            <Button variant="outline" size="sm" onClick={load}>
              Reintentar
            </Button>
          }
        />
      )}

      {view.kind === "ready" && view.enrollments.length === 0 && (
        <EmptyState title="Sin inscripciones pendientes" description="Todo al día por ahora." />
      )}

      {view.kind === "ready" && view.enrollments.length > 0 && (
        <div className="flex flex-col gap-3">
          {view.enrollments.map((enrollment) => (
            <Card key={enrollment.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-white">{enrollment.studentName}</p>
                <p className="text-sm text-gray">
                  {enrollment.modality} · {enrollment.package} · {enrollment.phone}
                </p>
                {enrollment.paymentReference && (
                  <p className="text-xs text-gray-dim">Ref. pago: {enrollment.paymentReference}</p>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  loading={actingId === enrollment.id}
                  onClick={() => handleDecision(enrollment, "reject")}
                >
                  Rechazar
                </Button>
                <Button
                  size="sm"
                  loading={actingId === enrollment.id}
                  onClick={() => handleDecision(enrollment, "approve")}
                >
                  Aprobar
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
