"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Search } from "lucide-react";
import { Button, Card, Input } from "@/components/ui";
import { PaymentStatusBadge, StudentStatusBadge } from "@/components/ui/StatusBadge";
import { ErrorState, EmptyState } from "@/components/ui/States";
import { consultationSchema, type ConsultationInput } from "@/lib/validation/consultation";
import { consultByCedula, type ConsultationResult } from "@/services/consultation.service";

type ViewState =
  | { kind: "idle" }
  | { kind: "found"; data: ConsultationResult }
  | { kind: "not_found" }
  | { kind: "rate_limited" }
  | { kind: "error"; message: string };

export function ConsultationForm() {
  const [view, setView] = useState<ViewState>({ kind: "idle" });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationInput>({ resolver: zodResolver(consultationSchema) });

  const onSubmit = async (values: ConsultationInput) => {
    const result = await consultByCedula(values.cedula);
    if (result.status === "found") setView({ kind: "found", data: result.data });
    else if (result.status === "not_found") setView({ kind: "not_found" });
    else if (result.status === "rate_limited") setView({ kind: "rate_limited" });
    else setView({ kind: "error", message: result.message });
  };

  return (
    <div className="flex flex-col gap-6">
      <Card className="p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            label="Cédula"
            placeholder="V-12345678"
            error={errors.cedula?.message}
            {...register("cedula")}
          />
          <Button type="submit" size="lg" loading={isSubmitting}>
            <Search className="size-4" /> Consultar
          </Button>
        </form>
      </Card>

      {view.kind === "found" && (
        <Card className="flex flex-col gap-4 p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-2xl uppercase tracking-wide">{view.data.displayName}</h3>
            <StudentStatusBadge status={view.data.status} />
          </div>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wide text-gray-dim">Modalidad</dt>
              <dd className="text-white">{view.data.modality}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-gray-dim">Cinturón</dt>
              <dd className="text-white">{view.data.belt}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-gray-dim">Próximo vencimiento</dt>
              <dd className="text-white">
                {new Date(view.data.nextDueDate).toLocaleDateString("es-VE", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-gray-dim">Mensualidad</dt>
              <dd>
                <PaymentStatusBadge status={view.data.paymentStatus} />
              </dd>
            </div>
          </dl>
        </Card>
      )}

      {view.kind === "not_found" && (
        <EmptyState
          title="No encontramos esa cédula"
          description="Verifica que la escribiste correctamente o contacta al dojo por WhatsApp."
        />
      )}

      {view.kind === "rate_limited" && (
        <ErrorState title="Demasiadas solicitudes" description="Espera un minuto antes de volver a intentar." />
      )}

      {view.kind === "error" && <ErrorState description={view.message} />}
    </div>
  );
}
