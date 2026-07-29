"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button, Card, Input } from "@/components/ui";
import { ErrorState, LoadingState } from "@/components/ui/States";
import { useToast } from "@/components/ui/Toast";
import { getStatistics, setStatistics } from "@/services/cms.service";

type FormValues = {
  championships: number;
  medals: number;
  beltsDelivered: number;
  activeStudents: number;
};

export default function AdminEstadisticasPage() {
  const { push } = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<FormValues>({
    championships: 0,
    medals: 0,
    beltsDelivered: 0,
    activeStudents: 0,
  });

  useEffect(() => {
    getStatistics()
      .then((doc) => {
        if (doc) {
          setForm({
            championships: doc.championships,
            medals: doc.medals,
            beltsDelivered: doc.beltsDelivered,
            activeStudents: doc.activeStudents ?? 0,
          });
        }
      })
      .catch(() => setError("No se pudieron cargar las estadísticas."))
      .finally(() => setLoading(false));
  }, []);

  const onSave = async () => {
    setSaving(true);
    try {
      await setStatistics(form);
      push("Estadísticas actualizadas.", "success");
    } catch {
      push("No se pudo guardar. Intenta de nuevo.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader title="Estadísticas" description="Números que se muestran en la landing pública." />

      {loading && <LoadingState label="Cargando estadísticas…" />}
      {error && <ErrorState description={error} />}

      {!loading && !error && (
        <Card className="max-w-md p-6">
          <div className="flex flex-col gap-4">
            <Input
              label="Campeonatos"
              type="number"
              value={form.championships}
              onChange={(e) => setForm({ ...form, championships: Number(e.target.value) })}
            />
            <Input
              label="Medallas"
              type="number"
              value={form.medals}
              onChange={(e) => setForm({ ...form, medals: Number(e.target.value) })}
            />
            <Input
              label="Cinturones entregados"
              type="number"
              value={form.beltsDelivered}
              onChange={(e) => setForm({ ...form, beltsDelivered: Number(e.target.value) })}
            />
            <Input
              label="Atletas activos"
              type="number"
              value={form.activeStudents}
              onChange={(e) => setForm({ ...form, activeStudents: Number(e.target.value) })}
            />
            <Button onClick={onSave} loading={saving}>
              Guardar
            </Button>
          </div>
        </Card>
      )}
    </>
  );
}
