"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button, Card, Input, Modal, Select } from "@/components/ui";
import { PaymentStatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";
import { useToast } from "@/components/ui/Toast";
import { useAdminAuth } from "@/features/auth/useAdminAuth";
import { useBcvRate } from "@/hooks/useBcvRate";
import { listStudents } from "@/services/students.service";
import { listPayments, registerPayment } from "@/services/payments.service";
import type { Payment, Student } from "@/types/firestore";

type ViewState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; payments: Payment[]; students: Student[] };

const methodLabels: Record<Payment["paymentMethod"], string> = {
  pago_movil: "Pago móvil",
  transferencia: "Transferencia",
  cash: "Efectivo",
  other: "Otro",
};

export default function AdminPagosPage() {
  const { adminUser } = useAdminAuth();
  const { push } = useToast();
  const bcv = useBcvRate();
  const [view, setView] = useState<ViewState>({ kind: "loading" });
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    studentId: "",
    period: new Date().toISOString().slice(0, 7),
    amountUsd: "",
    paymentMethod: "pago_movil" as Payment["paymentMethod"],
    reference: "",
  });

  const load = async () => {
    setView({ kind: "loading" });
    try {
      const [payments, students] = await Promise.all([listPayments(), listStudents()]);
      setView({ kind: "ready", payments, students });
    } catch {
      setView({ kind: "error", message: "No se pudieron cargar los pagos." });
    }
  };

  useEffect(() => {
    load();
  }, []);

  const studentName = (id: string) =>
    view.kind === "ready" ? (view.students.find((s) => s.id === id)?.nombreAlumno ?? "—") : "—";

  const onSave = async () => {
    if (!adminUser || bcv.status !== "success") return;
    setSaving(true);
    try {
      const amountUsd = Number(form.amountUsd);
      await registerPayment({
        studentId: form.studentId,
        period: form.period,
        amountUsd,
        amountVes: Math.round(amountUsd * bcv.rate * 100) / 100,
        exchangeRate: bcv.rate,
        exchangeRateDate: bcv.date,
        exchangeRateSource: bcv.source,
        paymentMethod: form.paymentMethod,
        reference: form.reference || undefined,
        verifiedBy: adminUser.uid,
      });
      push("Pago registrado.", "success");
      setModalOpen(false);
      setForm({ studentId: "", period: new Date().toISOString().slice(0, 7), amountUsd: "", paymentMethod: "pago_movil", reference: "" });
      await load();
    } catch {
      push("No se pudo registrar el pago.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader title="Pagos" description="Historial y registro manual de pagos verificados." />

      <Button
        size="sm"
        className="mb-6"
        onClick={() => setModalOpen(true)}
        disabled={view.kind !== "ready" || view.students.length === 0}
      >
        <Plus className="size-4" /> Registrar pago
      </Button>

      {view.kind === "loading" && <LoadingState label="Cargando pagos…" />}
      {view.kind === "error" && <ErrorState description={view.message} />}
      {view.kind === "ready" && view.payments.length === 0 && (
        <EmptyState title="Sin pagos registrados" description="Registra el primer pago con el botón de arriba." />
      )}

      {view.kind === "ready" && view.payments.length > 0 && (
        <div className="flex flex-col gap-2">
          {view.payments.map((p) => (
            <Card key={p.id} className="flex items-center justify-between gap-4 p-4">
              <div>
                <p className="font-semibold text-white">{studentName(p.studentId)}</p>
                <p className="text-sm text-gray">
                  {p.period} · ${p.amountUsd} · {methodLabels[p.paymentMethod]}
                  {p.reference && ` · Ref. ${p.reference}`}
                </p>
              </div>
              <PaymentStatusBadge status={p.status} />
            </Card>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Registrar pago">
        <div className="flex flex-col gap-4">
          <Select
            label="Alumno"
            value={form.studentId}
            onChange={(e) => setForm({ ...form, studentId: e.target.value })}
          >
            <option value="" disabled>
              Selecciona un alumno
            </option>
            {view.kind === "ready" &&
              view.students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nombreAlumno}
                </option>
              ))}
          </Select>
          <Input
            label="Período (AAAA-MM)"
            value={form.period}
            onChange={(e) => setForm({ ...form, period: e.target.value })}
          />
          <Input
            label="Monto (USD)"
            type="number"
            step="0.01"
            value={form.amountUsd}
            onChange={(e) => setForm({ ...form, amountUsd: e.target.value })}
          />
          {bcv.status === "success" && form.amountUsd && (
            <p className="text-xs text-gray-dim">
              Equivalente: {(Number(form.amountUsd) * bcv.rate).toLocaleString("es-VE", { maximumFractionDigits: 2 })}{" "}
              VES (tasa BCV {bcv.rate.toLocaleString("es-VE")})
            </p>
          )}
          {bcv.status !== "success" && (
            <p className="text-xs text-danger">
              No se pudo obtener la tasa BCV — no se puede registrar el pago sin un snapshot de tasa válido.
            </p>
          )}
          <Select
            label="Método"
            value={form.paymentMethod}
            onChange={(e) => setForm({ ...form, paymentMethod: e.target.value as Payment["paymentMethod"] })}
          >
            <option value="pago_movil">Pago móvil</option>
            <option value="transferencia">Transferencia</option>
            <option value="cash">Efectivo</option>
            <option value="other">Otro</option>
          </Select>
          <Input
            label="Referencia"
            value={form.reference}
            onChange={(e) => setForm({ ...form, reference: e.target.value })}
          />
          <Button
            onClick={onSave}
            loading={saving}
            disabled={!form.studentId || !form.amountUsd || bcv.status !== "success"}
          >
            Registrar
          </Button>
        </div>
      </Modal>
    </>
  );
}
