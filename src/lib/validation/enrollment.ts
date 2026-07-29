import { z } from "zod";

const cedulaRegex = /^[VEve][- ]?\d{6,9}$/;
const phoneRegex = /^0?4\d{2}[- ]?\d{7}$/;

export const enrollmentSchema = z
  .object({
    esMenorDeEdad: z.boolean(),
    nombreAlumno: z.string().trim().min(3, "Ingresa el nombre completo del alumno"),
    cedulaAlumno: z
      .string()
      .trim()
      .regex(cedulaRegex, "Cédula inválida (ej. V-12345678)")
      .optional()
      .or(z.literal("")),
    nombreRepresentante: z.string().trim().optional().or(z.literal("")),
    cedulaRepresentante: z.string().trim().optional().or(z.literal("")),
    telefonoContacto: z
      .string()
      .trim()
      .regex(phoneRegex, "Teléfono inválido (ej. 0424-1234567)"),
    modalidad: z.string().min(1, "Selecciona una modalidad"),
    paquete: z.string().min(1, "Selecciona un paquete"),
    referenciaPago: z.string().trim().min(4, "Ingresa la referencia del pago"),
    montoUsd: z.coerce.number().positive("El monto debe ser mayor a 0"),
  })
  .superRefine((data, ctx) => {
    if (data.esMenorDeEdad) {
      if (!data.nombreRepresentante) {
        ctx.addIssue({
          code: "custom",
          path: ["nombreRepresentante"],
          message: "El nombre del representante es obligatorio",
        });
      }
      if (!data.cedulaRepresentante || !cedulaRegex.test(data.cedulaRepresentante)) {
        ctx.addIssue({
          code: "custom",
          path: ["cedulaRepresentante"],
          message: "Cédula del representante inválida",
        });
      }
    } else if (!data.cedulaAlumno) {
      ctx.addIssue({
        code: "custom",
        path: ["cedulaAlumno"],
        message: "La cédula del alumno es obligatoria",
      });
    }
  });

export type EnrollmentFormValues = z.infer<typeof enrollmentSchema>;
