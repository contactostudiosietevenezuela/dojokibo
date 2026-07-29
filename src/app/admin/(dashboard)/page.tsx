"use client";

import { Users, ClipboardList, Wallet, AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";

const cards = [
  { label: "Alumnos activos", value: "—", icon: Users },
  { label: "Inscripciones pendientes", value: "—", icon: ClipboardList },
  { label: "Mensualidades pendientes", value: "—", icon: Wallet },
  { label: "Vencidos", value: "—", icon: AlertTriangle },
];

export default function AdminOverviewPage() {
  return (
    <>
      <PageHeader title="Resumen" description="Centro de operaciones de DojoKibō." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.label} className="flex items-center gap-4 p-5">
            <div className="flex size-10 items-center justify-center rounded-sm bg-red/10 text-red">
              <card.icon className="size-5" aria-hidden />
            </div>
            <div>
              <p className="font-display text-2xl leading-none">{card.value}</p>
              <p className="text-xs uppercase tracking-wide text-gray-dim">{card.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <p className="mt-8 text-sm text-gray-dim">
        Las métricas se conectan a Firestore en la Fase 7 (CMS). Por ahora este panel muestra la
        estructura visual del dashboard.
      </p>
    </>
  );
}
