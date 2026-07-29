"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button, Card, Input } from "@/components/ui";
import { ErrorState, LoadingState } from "@/components/ui/States";
import { useToast } from "@/components/ui/Toast";
import { getHeroContent, setHeroContent } from "@/services/cms.service";

type FormValues = {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaUrl: string;
  secondaryCtaLabel: string;
  secondaryCtaUrl: string;
  active: boolean;
};

const empty: FormValues = {
  eyebrow: "",
  title: "",
  subtitle: "",
  primaryCtaLabel: "",
  primaryCtaUrl: "",
  secondaryCtaLabel: "",
  secondaryCtaUrl: "",
  active: true,
};

export default function AdminHeroPage() {
  const { push } = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<FormValues>(empty);

  useEffect(() => {
    getHeroContent()
      .then((doc) => {
        if (doc) {
          setForm({
            eyebrow: doc.eyebrow ?? "",
            title: doc.title,
            subtitle: doc.subtitle ?? "",
            primaryCtaLabel: doc.primaryCtaLabel,
            primaryCtaUrl: doc.primaryCtaUrl,
            secondaryCtaLabel: doc.secondaryCtaLabel ?? "",
            secondaryCtaUrl: doc.secondaryCtaUrl ?? "",
            active: doc.active,
          });
        }
      })
      .catch(() => setError("No se pudo cargar el Hero."))
      .finally(() => setLoading(false));
  }, []);

  const onSave = async () => {
    setSaving(true);
    try {
      await setHeroContent(form);
      push("Hero actualizado.", "success");
    } catch {
      push("No se pudo guardar. Intenta de nuevo.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader title="Hero" description="Título, subtítulo y CTAs de la portada de la landing." />

      {loading && <LoadingState label="Cargando…" />}
      {error && <ErrorState description={error} />}

      {!loading && !error && (
        <Card className="max-w-lg p-6">
          <div className="flex flex-col gap-4">
            <Input label="Eyebrow" value={form.eyebrow} onChange={(e) => setForm({ ...form, eyebrow: e.target.value })} />
            <Input label="Título" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <Input
              label="Subtítulo"
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="CTA principal (texto)"
                value={form.primaryCtaLabel}
                onChange={(e) => setForm({ ...form, primaryCtaLabel: e.target.value })}
              />
              <Input
                label="CTA principal (URL)"
                value={form.primaryCtaUrl}
                onChange={(e) => setForm({ ...form, primaryCtaUrl: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="CTA secundaria (texto)"
                value={form.secondaryCtaLabel}
                onChange={(e) => setForm({ ...form, secondaryCtaLabel: e.target.value })}
              />
              <Input
                label="CTA secundaria (URL)"
                value={form.secondaryCtaUrl}
                onChange={(e) => setForm({ ...form, secondaryCtaUrl: e.target.value })}
              />
            </div>
            <Button onClick={onSave} loading={saving}>
              Guardar
            </Button>
          </div>
        </Card>
      )}
    </>
  );
}
