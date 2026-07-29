"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button, Card, Checkbox, ImageUpload, Input, Modal } from "@/components/ui";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";
import { useCrudList } from "@/hooks/useCrudList";
import { servicesService } from "@/services/cms.service";
import type { ServiceDoc } from "@/types/firestore";

type FormValues = {
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  ageMin: number | "";
  ageMax: number | "";
  active: boolean;
  order: number;
};

const emptyForm: FormValues = {
  name: "",
  slug: "",
  description: "",
  imageUrl: "",
  ageMin: "",
  ageMax: "",
  active: true,
  order: 0,
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function AdminServiciosPage() {
  const { state, reload, deletingId, handleRemove } = useCrudList(servicesService);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormValues>(emptyForm);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (service: ServiceDoc) => {
    setEditingId(service.id);
    setForm({
      name: service.name,
      slug: service.slug,
      description: service.description,
      imageUrl: service.imageUrl ?? "",
      ageMin: service.ageMin ?? "",
      ageMax: service.ageMax ?? "",
      active: service.active,
      order: service.order,
    });
    setModalOpen(true);
  };

  const onSave = async () => {
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        slug: form.slug || slugify(form.name),
        description: form.description,
        imageUrl: form.imageUrl,
        ageMin: form.ageMin === "" ? undefined : form.ageMin,
        ageMax: form.ageMax === "" ? undefined : form.ageMax,
        active: form.active,
        order: form.order,
      };
      if (editingId) await servicesService.update(editingId, payload);
      else await servicesService.create(payload);
      setModalOpen(false);
      await reload();
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader title="Disciplinas" description="Servicios que se muestran en la landing pública." />

      <Button size="sm" className="mb-6" onClick={openCreate}>
        <Plus className="size-4" /> Nueva disciplina
      </Button>

      {state.kind === "loading" && <LoadingState label="Cargando disciplinas…" />}
      {state.kind === "error" && <ErrorState description={state.message} />}
      {state.kind === "ready" && state.items.length === 0 && (
        <EmptyState title="Sin disciplinas" description="Crea la primera con el botón de arriba." />
      )}

      {state.kind === "ready" && state.items.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {state.items.map((s) => (
            <Card key={s.id} className="flex flex-col gap-2 p-5">
              <div className="flex items-start justify-between">
                <p className="font-semibold text-white">{s.name}</p>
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
              <p className="text-sm text-gray">{s.description}</p>
              {!s.active && <p className="text-xs text-warning">Inactivo</p>}
            </Card>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Editar disciplina" : "Nueva disciplina"}>
        <div className="flex flex-col gap-4">
          <ImageUpload
            label="Imagen"
            value={form.imageUrl || undefined}
            onChange={(url) => setForm({ ...form, imageUrl: url ?? "" })}
          />
          <Input label="Nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input
            label="Descripción"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Edad mínima"
              type="number"
              value={form.ageMin}
              onChange={(e) => setForm({ ...form, ageMin: e.target.value === "" ? "" : Number(e.target.value) })}
            />
            <Input
              label="Edad máxima"
              type="number"
              value={form.ageMax}
              onChange={(e) => setForm({ ...form, ageMax: e.target.value === "" ? "" : Number(e.target.value) })}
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
