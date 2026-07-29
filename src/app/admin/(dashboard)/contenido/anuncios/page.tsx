"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Badge, Button, Card, Input, Modal, Select } from "@/components/ui";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";
import { useCrudList } from "@/hooks/useCrudList";
import { announcementsService } from "@/services/cms.service";
import type { AnnouncementDoc } from "@/types/firestore";

type FormValues = {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaUrl: string;
  status: AnnouncementDoc["status"];
  priority: number;
};

const emptyForm: FormValues = {
  title: "",
  subtitle: "",
  ctaLabel: "",
  ctaUrl: "",
  status: "draft",
  priority: 1,
};

export default function AdminAnunciosPage() {
  const { state, reload, deletingId, handleRemove } = useCrudList(announcementsService);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormValues>(emptyForm);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (a: AnnouncementDoc) => {
    setEditingId(a.id);
    setForm({
      title: a.title,
      subtitle: a.subtitle ?? "",
      ctaLabel: a.ctaLabel ?? "",
      ctaUrl: a.ctaUrl ?? "",
      status: a.status,
      priority: a.priority,
    });
    setModalOpen(true);
  };

  const onSave = async () => {
    setSaving(true);
    try {
      if (editingId) await announcementsService.update(editingId, form);
      else await announcementsService.create(form);
      setModalOpen(false);
      await reload();
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader title="Anuncios" description="Banners y temporada de inscripción de la landing." />

      <Button size="sm" className="mb-6" onClick={openCreate}>
        <Plus className="size-4" /> Nuevo anuncio
      </Button>

      {state.kind === "loading" && <LoadingState label="Cargando anuncios…" />}
      {state.kind === "error" && <ErrorState description={state.message} />}
      {state.kind === "ready" && state.items.length === 0 && (
        <EmptyState title="Sin anuncios" description="Crea el primero con el botón de arriba." />
      )}

      {state.kind === "ready" && state.items.length > 0 && (
        <div className="flex flex-col gap-3">
          {state.items.map((a) => (
            <Card key={a.id} className="flex items-center justify-between gap-4 p-5">
              <div>
                <div className="mb-1 flex gap-2">
                  <Badge variant={a.status === "published" ? "success" : "outline"}>
                    {a.status === "published" ? "Publicado" : "Borrador"}
                  </Badge>
                </div>
                <p className="font-semibold text-white">{a.title}</p>
                <p className="text-sm text-gray">{a.subtitle}</p>
              </div>
              <div className="flex shrink-0 gap-1">
                <button onClick={() => openEdit(a)} aria-label="Editar" className="text-gray hover:text-white">
                  <Pencil className="size-4" />
                </button>
                <button
                  onClick={() => handleRemove(a.id)}
                  aria-label="Eliminar"
                  disabled={deletingId === a.id}
                  className="text-gray hover:text-danger disabled:opacity-50"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Editar anuncio" : "Nuevo anuncio"}>
        <div className="flex flex-col gap-4">
          <Input label="Título" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input
            label="Subtítulo"
            value={form.subtitle}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="CTA (texto)"
              value={form.ctaLabel}
              onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })}
            />
            <Input
              label="CTA (URL)"
              value={form.ctaUrl}
              onChange={(e) => setForm({ ...form, ctaUrl: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Estado"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as AnnouncementDoc["status"] })}
            >
              <option value="draft">Borrador</option>
              <option value="published">Publicado</option>
            </Select>
            <Input
              label="Prioridad"
              type="number"
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: Number(e.target.value) })}
            />
          </div>
          <Button onClick={onSave} loading={saving}>
            Guardar
          </Button>
        </div>
      </Modal>
    </>
  );
}
