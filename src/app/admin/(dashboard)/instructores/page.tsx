"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button, Card, Checkbox, ImageUpload, Input, Modal } from "@/components/ui";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";
import { useCrudList } from "@/hooks/useCrudList";
import { instructorsService } from "@/services/cms.service";
import type { InstructorDoc } from "@/types/firestore";

type FormValues = Omit<InstructorDoc, "id" | "createdAt" | "updatedAt">;

const emptyForm: FormValues = {
  name: "",
  role: "",
  rank: "",
  certification: "",
  bio: "",
  imageUrl: "",
  active: true,
  order: 0,
};

export default function AdminInstructoresPage() {
  const { state, reload, deletingId, handleRemove } = useCrudList(instructorsService);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormValues>(emptyForm);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (instructor: InstructorDoc) => {
    setEditingId(instructor.id);
    setForm({
      name: instructor.name,
      role: instructor.role,
      rank: instructor.rank ?? "",
      certification: instructor.certification ?? "",
      bio: instructor.bio ?? "",
      imageUrl: instructor.imageUrl ?? "",
      active: instructor.active,
      order: instructor.order,
    });
    setModalOpen(true);
  };

  const onSave = async () => {
    setSaving(true);
    try {
      if (editingId) await instructorsService.update(editingId, form);
      else await instructorsService.create(form);
      setModalOpen(false);
      await reload();
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader title="Instructores" description="Cuerpo docente del dojo." />

      <Button size="sm" className="mb-6" onClick={openCreate}>
        <Plus className="size-4" /> Nuevo instructor
      </Button>

      {state.kind === "loading" && <LoadingState label="Cargando instructores…" />}
      {state.kind === "error" && <ErrorState description={state.message} />}
      {state.kind === "ready" && state.items.length === 0 && (
        <EmptyState title="Sin instructores" description="Crea el primero con el botón de arriba." />
      )}

      {state.kind === "ready" && state.items.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-3">
          {state.items.map((i) => (
            <Card key={i.id} className="flex flex-col gap-1 p-5">
              <div className="flex items-start justify-between">
                <p className="font-semibold text-white">{i.name}</p>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(i)} aria-label="Editar" className="text-gray hover:text-white">
                    <Pencil className="size-4" />
                  </button>
                  <button
                    onClick={() => handleRemove(i.id)}
                    aria-label="Eliminar"
                    disabled={deletingId === i.id}
                    className="text-gray hover:text-danger disabled:opacity-50"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray">{i.role}</p>
              <p className="text-xs text-red">{i.rank}</p>
              {!i.active && <p className="text-xs text-warning">Inactivo</p>}
            </Card>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Editar instructor" : "Nuevo instructor"}>
        <div className="flex flex-col gap-4">
          <ImageUpload
            label="Foto"
            value={form.imageUrl || undefined}
            onChange={(url) => setForm({ ...form, imageUrl: url ?? "" })}
          />
          <Input label="Nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="Rol" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          <Input label="Grado" value={form.rank} onChange={(e) => setForm({ ...form, rank: e.target.value })} />
          <Input
            label="Certificación"
            value={form.certification}
            onChange={(e) => setForm({ ...form, certification: e.target.value })}
          />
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
