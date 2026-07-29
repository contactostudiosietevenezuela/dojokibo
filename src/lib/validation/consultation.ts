import { z } from "zod";

export const consultationSchema = z.object({
  cedula: z
    .string()
    .trim()
    .regex(/^[VEve][- ]?\d{6,9}$/, "Cédula inválida (ej. V-12345678)"),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;

export { normalizeCedula } from "@/lib/cedula";
