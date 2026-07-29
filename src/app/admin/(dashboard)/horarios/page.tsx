"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button, Card, Checkbox, Input, Modal } from "@/components/ui";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";
import { useCrudList } from "@/hooks/useCrudList";
import { schedulesService } from "@/services/cms.service";
import type { ScheduleDoc } from "@/types/firestore";

const DAY_OPTIONS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

type FormValues = Omit<ScheduleDoc, "id" | "createdAt" | "updatedAt">;

const emptyForm: FormValues = {
  title: "",
  ageLabel: "",
  days: [],
  startTime: "",
  endTime: "",
  enrollmentPriceUsd: 0,
  monthlyPriceUsd: 0,
  active: true,
  order: 0,
};

export default function AdminHorariosPage() {
  const { state, reload, deletingId, handleRemove } = useCrudList(schedulesService);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormValues>(emptyForm);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (schedule: ScheduleDoc) => {
    setEditingId(schedule.id);
    setForm({
      title: schedule.title,
      ageLabel: schedule.ageLabel ?? "",
      days: schedule.days,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
      enrollmentPriceUsd: schedule.enrollmentPriceUsd ?? 0,
      monthlyPriceUsd: schedule.monthlyPriceUsd ?? 0,
      active: schedule.active,
      order: schedule.order,
    });
    setModalOpen(true);
  };

  const toggleDay = (day: string) => {
    setForm((f) => ({
      ...f,
      days: f.days.includes(day) ? f.days.filter((d) => d !== day) : [...f.days, day],
    }));
  };

  const onSave = async () => {
    setSaving(true);
    try {
      if (editingId) await schedulesService.update(editingId, form);
      else await schedulesService.create(form);
      setModalOpen(false);
      await reload();
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader title="Horarios" description="Días, horas, edades y precios por modalidad." />

      <Button size="sm" className="mb-6" onClick={openCreate}>
        <Plus className="size-4" /> Nuevo horario
      </Button>

      {state.kind === "loading" && <LoadingState label="Cargando horarios…" />}
      {state.kind === "error" && <ErrorState description={state.message} />}
      {state.kind === "ready" && state.items.length === 0 && (
        <EmptyState title="Sin horarios" description="Crea el primero con el botón de arriba." />
      )}

      {state.kind === "ready" && state.items.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-3">
          {state.items.map((s) => (
            <Card key={s.id} className="flex flex-col gap-2 p-5">
              <div className="flex items-start justify-between">
                <p className="font-semibold text-white">{s.title}</p>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(s)} aria-label="Editar" className="text-gray hover:text-white">
                    <Pencil className="size-4" />
                  </button>
                  <button
                    onClick={() => handleRemove(s.id)}
                    aria-label="Eliminar"
                    disabled={deletingId === s.id}
                    className="text-gray hover:text-danger disabled:opacity-50"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray">{s.ageLabel}</p>
              <p className="text-sm text-gray">
                {s.days.join(" · ")} · {s.startTime}–{s.endTime}
              </p>
              <p className="text-xs text-gray-dim">
                Mensualidad ${s.monthlyPriceUsd} · Inscripción ${s.enrollmentPriceUsd}
              </p>
              {!s.active && <p className="text-xs text-warning">Inactivo</p>}
            </Card>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Editar horario" : "Nuevo horario"}>
        <div className="flex flex-col gap-4">
          <Input label="Título" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input
            label="Etiqueta de edad"
            value={form.ageLabel}
            onChange={(e) => setForm({ ...form, ageLabel: e.target.value })}
          />
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-gray">Días</span>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {DAY_OPTIONS.map((day) => (
                <Checkbox key={day} label={day} checked={form.days.includes(day)} onChange={() => toggleDay(day)} />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Hora inicio"
              value={form.startTime}
              placeholder="4:00 PM"
              onChange={(e) => setForm({ ...form, startTime: e.target.value })}
            />
            <Input
              label="Hora fin"
              value={form.endTime}
              placeholder="5:00 PM"
              onChange={(e) => setForm({ ...form, endTime: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Inscripción (USD)"
              type="number"
              value={form.enrollmentPriceUsd}
              onChange={(e) => setForm({ ...form, enrollmentPriceUsd: Number(e.target.value) })}
            />
            <Input
              label="Mensualidad (USD)"
              type="number"
              value={form.monthlyPriceUsd}
              onChange={(e) => setForm({ ...form, monthlyPriceUsd: Number(e.target.value) })}
            />
          </div>
          <Input
            label="Orden"
            type="number"
            value={form.order}
            onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
          />
          <Checkbox
            label="Activo (visible en la landing)"
            checked={form.active}
            onChange={(e) => setForm({ ...form, active: e.target.checked })}
          />
          <Button onClick={onSave} loading={saving}>
            Guardar
          </Button>
        </div>
      </Modal>
    </>
  );
}
