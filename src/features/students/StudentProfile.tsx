"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card, Input, Select } from "@/components/ui";
import { PaymentStatusBadge, StudentStatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";
import { useToast } from "@/components/ui/Toast";
import { studentsService } from "@/services/students.service";
import { listPaymentsByStudent } from "@/services/payments.service";
import { logAction } from "@/services/auditLog.service";
import { useAdminAuth } from "@/features/auth/useAdminAuth";
import type { Payment, Student, StudentStatus } from "@/types/firestore";

const BELTS = ["Blanco", "Amarillo", "Naranja", "Verde", "Azul", "Púrpura", "Marrón", "Negro"];

export function StudentProfile({ studentId }: { studentId: string }) {
  const { push } = useToast();
  const { adminUser } = useAdminAuth();
  const [student, setStudent] = useState<Student | null>(null);
  const [payments, setPayments] = useState<Payment[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    studentsService
      .get(studentId)
      .then((s) => setStudent(s))
      .catch(() => setError("No se pudo cargar el alumno."))
      .finally(() => setLoading(false));
    listPaymentsByStudent(studentId)
      .then(setPayments)
      .catch(() => setPayments([]));
  };

  useEffect(load, [studentId]);

  const updateField = async (field: "cinturon" | "modalidad" | "estado", value: string) => {
    if (!student) return;
    const before = student[field];
    setSaving(true);
    try {
      await studentsService.update(student.id, { [field]: value } as Partial<Student>);
      setStudent({ ...student, [field]: value } as Student);
      push("Cambios guardados.", "success");
      if (adminUser) {
        logAction({
          actorId: adminUser.uid,
          action: `student.update_${field}`,
          entity: "student",
          entityId: student.id,
          before: { [field]: before },
          after: { [field]: value },
        }).catch(() => {});
      }
    } catch {
      push("No se pudo guardar. Intenta de nuevo.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Link href="/admin/alumnos" className="mb-4 flex items-center gap-1.5 text-sm text-gray hover:text-white">
        <ArrowLeft className="size-4" /> Volver a alumnos
      </Link>

      {loading && <LoadingState label="Cargando alumno…" />}
      {error && <ErrorState description={error} />}

      {!loading && !error && student && (
        <>
          <PageHeader title={student.nombreAlumno} />

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="flex flex-col gap-4 p-6">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-red">Identidad</h2>
              <dl className="flex flex-col gap-2 text-sm">
                <Row label="Cédula" value={student.cedulaAlumno ?? "—"} />
                <Row label="Representante" value={student.nombreRepresentante ?? "—"} />
                <Row label="Cédula representante" value={student.cedulaRepresentante ?? "—"} />
                <Row label="Teléfono" value={student.telefonoContacto ?? "—"} />
              </dl>
            </Card>

            <Card className="flex flex-col gap-4 p-6">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-red">Formación</h2>
              <div className="flex flex-col gap-3">
                <Input label="Modalidad" defaultValue={student.modalidad} onBlur={(e) => updateField("modalidad", e.target.value)} />
                <Select label="Cinturón" value={student.cinturon} onChange={(e) => updateField("cinturon", e.target.value)}>
                  {BELTS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </Select>
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gray">Estado</span>
                  <div className="flex items-center gap-3">
                    <StudentStatusBadge status={student.estado} />
                    <Select
                      className="max-w-[180px]"
                      value={student.estado}
                      onChange={(e) => updateField("estado", e.target.value as StudentStatus)}
                    >
                      <option value="active">Activo</option>
                      <option value="inactive">Inactivo</option>
                      <option value="pending">Pendiente</option>
                      <option value="rejected">Rechazado</option>
                    </Select>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="flex flex-col gap-4 p-6 lg:col-span-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-wide text-red">Finanzas</h2>
                <Link href="/admin/pagos" className="text-xs text-gray hover:text-white">
                  Registrar pago →
                </Link>
              </div>

              {payments === null && <LoadingState label="Cargando historial…" />}
              {payments !== null && payments.length === 0 && (
                <EmptyState title="Sin pagos registrados" description="Este alumno todavía no tiene pagos." />
              )}
              {payments !== null && payments.length > 0 && (
                <div className="flex flex-col gap-2">
                  {payments.map((p) => (
                    <div key={p.id} className="flex items-center justify-between border-b border-white/5 pb-2 text-sm">
                      <span className="text-white">
                        {p.period} · ${p.amountUsd}
                      </span>
                      <PaymentStatusBadge status={p.status} />
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {saving && <p className="mt-4 text-xs text-gray-dim">Guardando…</p>}
        </>
      )}
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-white/5 pb-2">
      <dt className="text-gray-dim">{label}</dt>
      <dd className="text-white">{value}</dd>
    </div>
  );
}
