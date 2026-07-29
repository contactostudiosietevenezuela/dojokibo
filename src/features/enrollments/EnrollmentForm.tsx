"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { Button, Card, Checkbox, Input, Select } from "@/components/ui";
import { useToast } from "@/components/ui/Toast";
import { enrollmentSchema, type EnrollmentFormValues } from "@/lib/validation/enrollment";
import { createEnrollment } from "@/services/enrollments.service";
import { mockSchedules } from "@/lib/mock-data";
import { useBcvRate } from "@/hooks/useBcvRate";

export function EnrollmentForm() {
  const { push } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof enrollmentSchema>, unknown, EnrollmentFormValues>({
    resolver: zodResolver(enrollmentSchema),
    defaultValues: { esMenorDeEdad: false },
  });

  const esMenorDeEdad = watch("esMenorDeEdad");
  const montoUsd = watch("montoUsd");
  const bcv = useBcvRate();

  const montoUsdNumber = typeof montoUsd === "number" ? montoUsd : Number(montoUsd);
  const montoVes =
    bcv.status === "success" && !Number.isNaN(montoUsdNumber) && montoUsdNumber > 0
      ? montoUsdNumber * bcv.rate
      : null;

  const onSubmit = async (values: EnrollmentFormValues) => {
    try {
      await createEnrollment({
        studentName: values.nombreAlumno,
        studentCedula: values.cedulaAlumno || undefined,
        representativeName: values.nombreRepresentante || undefined,
        representativeCedula: values.cedulaRepresentante || undefined,
        phone: values.telefonoContacto,
        modality: values.modalidad,
        package: values.paquete,
        paymentReference: values.referenciaPago,
        amountUsd: values.montoUsd,
        ...(bcv.status === "success"
          ? {
              amountVes: Math.round(values.montoUsd * bcv.rate * 100) / 100,
              exchangeRate: bcv.rate,
              exchangeRateSource: bcv.source,
            }
          : {}),
      });
      setSubmitted(true);
    } catch {
      push("No se pudo enviar la inscripción. Verifica tu conexión e inténtalo de nuevo.", "error");
    }
  };

  if (submitted) {
    return (
      <Card className="flex flex-col items-center gap-4 p-10 text-center">
        <CheckCircle2 className="size-10 text-success" aria-hidden />
        <h2 className="font-display text-2xl uppercase tracking-wide">Solicitud enviada</h2>
        <p className="max-w-sm text-sm text-gray">
          Tu inscripción quedó registrada como <strong className="text-white">pendiente</strong>. Un Sensei
          revisará tu pago y te contactará por WhatsApp para confirmar tu ingreso.
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <fieldset className="flex flex-col gap-4">
          <legend className="mb-1 text-xs font-semibold uppercase tracking-wide text-red">
            Información personal
          </legend>
          <Input
            label="Nombre del alumno"
            placeholder="Ej. Kenji Díaz"
            error={errors.nombreAlumno?.message}
            {...register("nombreAlumno")}
          />
          <Checkbox label="El alumno es menor de edad" {...register("esMenorDeEdad")} />

          {esMenorDeEdad ? (
            <>
              <Input
                label="Nombre del representante"
                placeholder="Ej. María Díaz"
                error={errors.nombreRepresentante?.message}
                {...register("nombreRepresentante")}
              />
              <Input
                label="Cédula del representante"
                placeholder="V-12345678"
                error={errors.cedulaRepresentante?.message}
                {...register("cedulaRepresentante")}
              />
            </>
          ) : (
            <Input
              label="Cédula del alumno"
              placeholder="V-12345678"
              error={errors.cedulaAlumno?.message}
              {...register("cedulaAlumno")}
            />
          )}

          <Input
            label="Teléfono de contacto"
            placeholder="0424-1234567"
            error={errors.telefonoContacto?.message}
            {...register("telefonoContacto")}
          />
        </fieldset>

        <fieldset className="flex flex-col gap-4">
          <legend className="mb-1 text-xs font-semibold uppercase tracking-wide text-red">
            Modalidad y paquete
          </legend>
          <Select label="Modalidad" defaultValue="" error={errors.modalidad?.message} {...register("modalidad")}>
            <option value="" disabled>
              Selecciona una modalidad
            </option>
            {mockSchedules.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title} ({s.ageLabel})
              </option>
            ))}
          </Select>
          <Select label="Paquete" defaultValue="" error={errors.paquete?.message} {...register("paquete")}>
            <option value="" disabled>
              Selecciona un paquete
            </option>
            <option value="mensual">Mensual</option>
            <option value="trimestral">Trimestral</option>
          </Select>
        </fieldset>

        <fieldset className="flex flex-col gap-4">
          <legend className="mb-1 text-xs font-semibold uppercase tracking-wide text-red">
            Información de pago
          </legend>
          <p className="text-xs text-gray-dim">
            Realiza el pago móvil o transferencia y adjunta la referencia. Un Sensei verificará el pago antes
            de activar tu inscripción.
          </p>
          <Input
            label="Monto pagado (USD)"
            type="number"
            step="0.01"
            placeholder="20.00"
            error={errors.montoUsd?.message}
            {...register("montoUsd")}
          />
          {bcv.status === "success" && montoVes !== null && (
            <p className="text-xs text-gray-dim">
              Equivalente: <span className="text-white">{montoVes.toLocaleString("es-VE", { maximumFractionDigits: 2 })} VES</span>{" "}
              (tasa BCV {bcv.rate.toLocaleString("es-VE")} · {bcv.source})
            </p>
          )}
          {bcv.status === "error" && (
            <p className="text-xs text-gray-dim">
              No se pudo obtener la tasa BCV en este momento — puedes continuar en USD, un Sensei confirmará el
              monto en bolívares al verificar tu pago.
            </p>
          )}
          <Input
            label="Referencia de pago"
            placeholder="Últimos dígitos de la referencia"
            error={errors.referenciaPago?.message}
            {...register("referenciaPago")}
          />
        </fieldset>

        <Button type="submit" size="lg" loading={isSubmitting}>
          Enviar inscripción
        </Button>
      </form>
    </Card>
  );
}
