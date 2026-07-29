"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Badge, Button, Card, Checkbox, ImageUpload, Input, Modal, Select } from "@/components/ui";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";
import { useCrudList } from "@/hooks/useCrudList";
import { achievementsService } from "@/services/cms.service";
import type { AchievementDoc } from "@/types/firestore";

type FormValues = {
  title: string;
  description: string;
  athleteName: string;
  championshipName: string;
  location: string;
  category: string;
  medal: AchievementDoc["medal"];
  imageUrl: string;
  featured: boolean;
  active: boolean;
};

const emptyForm: FormValues = {
  title: "",
  description: "",
  athleteName: "",
  championshipName: "",
  location: "",
  category: "",
  medal: "gold",
  imageUrl: "",
  featured: false,
  active: true,
};

export default function AdminLogrosPage() {
  const { state, reload, deletingId, handleRemove } = useCrudList(achievementsService);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormValues>(emptyForm);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (a: AchievementDoc) => {
    setEditingId(a.id);
    setForm({
      title: a.title,
      description: a.description ?? "",
      athleteName: a.athleteName ?? "",
      championshipName: a.championshipName ?? "",
      location: a.location ?? "",
      category: a.category ?? "",
      medal: a.medal,
      imageUrl: a.imageUrl ?? "",
      featured: a.featured,
      active: a.active,
    });
    setModalOpen(true);
  };

  const onSave = async () => {
    setSaving(true);
    try {
      if (editingId) await achievementsService.update(editingId, form);
      else await achievementsService.create(form);
      setModalOpen(false);
      await reload();
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader title="Logros" description="Campeonatos, medallas y achievement destacado de la landing." />

      <Button size="sm" className="mb-6" onClick={openCreate}>
        <Plus className="size-4" /> Nuevo logro
      </Button>

      {state.kind === "loading" && <LoadingState label="Cargando logros…" />}
      {state.kind === "error" && <ErrorState description={state.message} />}
      {state.kind === "ready" && state.items.length === 0 && (
        <EmptyState title="Sin logros" description="Crea el primero con el botón de arriba." />
      )}

      {state.kind === "ready" && state.items.length > 0 && (
        <div className="flex flex-col gap-3">
          {state.items.map((a) => (
            <Card key={a.id} className="flex items-center justify-between gap-4 p-5">
              <div>
                <div className="mb-1 flex gap-2">
                  <Badge variant="red">{a.medal}</Badge>
                  {a.featured && <Badge variant="outline">Destacado en Hero</Badge>}
                  {!a.active && <Badge variant="outline">Inactivo</Badge>}
                </div>
                <p className="font-semibold text-white">{a.title}</p>
                <p className="text-sm text-gray">
                  {a.championshipName} · {a.location}
                </p>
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

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Editar logro" : "Nuevo logro"}>
        <div className="flex flex-col gap-4">
          <ImageUpload
            label="Foto"
            value={form.imageUrl || undefined}
            onChange={(url) => setForm({ ...form, imageUrl: url ?? "" })}
          />
          <Input label="Título" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input
            label="Descripción"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Atleta"
              value={form.athleteName}
              onChange={(e) => setForm({ ...form, athleteName: e.target.value })}
            />
            <Input
              label="Campeonato"
              value={form.championshipName}
              onChange={(e) => setForm({ ...form, championshipName: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Ubicación"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
            <Input
              label="Categoría"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </div>
          <Select
            label="Medalla"
            value={form.medal}
            onChange={(e) => setForm({ ...form, medal: e.target.value as AchievementDoc["medal"] })}
          >
            <option value="gold">Oro</option>
            <option value="silver">Plata</option>
            <option value="bronze">Bronce</option>
            <option value="other">Otro</option>
          </Select>
          <Checkbox
            label="Destacado (aparece en el bloque Achievement del Hero)"
            checked={form.featured}
            onChange={(e) => setForm({ ...form, featured: e.target.checked })}
          />
          <Checkbox
            label="Activo"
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
