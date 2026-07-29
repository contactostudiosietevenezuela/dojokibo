"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button, Card, Input } from "@/components/ui";
import { ErrorState, LoadingState } from "@/components/ui/States";
import { useToast } from "@/components/ui/Toast";
import { getAboutContent, setAboutContent } from "@/services/cms.service";

export default function AdminAboutPage() {
  const { push } = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  useEffect(() => {
    getAboutContent()
      .then((doc) => {
        if (doc) {
          setTitle(doc.title);
          setText(doc.paragraphs.join("\n\n"));
        }
      })
      .catch(() => setError("No se pudo cargar el contenido."))
      .finally(() => setLoading(false));
  }, []);

  const onSave = async () => {
    setSaving(true);
    try {
      const paragraphs = text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);
      await setAboutContent({ title, paragraphs });
      push("Sección Nosotros actualizada.", "success");
    } catch {
      push("No se pudo guardar. Intenta de nuevo.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader title="Nosotros" description="Texto narrativo de la sección About de la landing." />

      {loading && <LoadingState label="Cargando…" />}
      {error && <ErrorState description={error} />}

      {!loading && !error && (
        <Card className="max-w-lg p-6">
          <div className="flex flex-col gap-4">
            <Input label="Título" value={title} onChange={(e) => setTitle(e.target.value)} />
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-gray">
                Párrafos (separa cada uno con una línea en blanco)
              </span>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={10}
                className="rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-white outline-none focus:border-red"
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
