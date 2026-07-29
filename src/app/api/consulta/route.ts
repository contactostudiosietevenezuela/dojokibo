import { NextResponse } from "next/server";
import { getAdminDb, AdminNotConfiguredError } from "@/lib/firebase/admin";
import { consultationSchema, normalizeCedula } from "@/lib/validation/consultation";
import { isRateLimited } from "@/lib/rate-limit";
import { computeStatus, getDueDate } from "@/lib/billing";
import type { Student } from "@/types/firestore";

export const runtime = "nodejs";

/**
 * Consulta pública por cédula. Nunca expone el documento completo de
 * `students` (teléfono, representante, pagos, notas administrativas) —
 * solo la proyección mínima definida en `ARCHITECTURE.md.md` §13.
 * Usa el Admin SDK para resolver la búsqueda por cédula sin depender de
 * reglas de Firestore legibles por cliente (§25 de MASTER_PROMPT.md).
 */
export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (isRateLimited(`consulta:${ip}`)) {
    return NextResponse.json(
      { error: "Demasiadas solicitudes. Intenta de nuevo en un minuto." },
      { status: 429 },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = consultationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Cédula inválida." }, { status: 400 });
  }

  const cedula = normalizeCedula(parsed.data.cedula);

  try {
    const snapshot = await getAdminDb()
      .collection("students")
      .where("cedulaAlumno", "==", cedula)
      .limit(1)
      .get();

    if (snapshot.empty) {
      // Respuesta genérica: no revelar si la cédula existe o no en el sistema.
      return NextResponse.json({ found: false });
    }

    const student = { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Student;

    if (student.estado === "pending" || student.estado === "rejected") {
      return NextResponse.json({ found: false });
    }

    const now = new Date();
    const dueDate = getDueDate({ year: now.getFullYear(), month: now.getMonth() + 1 });
    const paymentStatus = computeStatus(dueDate, false, now);

    return NextResponse.json({
      found: true,
      student: {
        displayName: student.nombreAlumno,
        status: student.estado,
        belt: student.cinturon,
        modality: student.modalidad,
        enrollmentDate: student.fechaInscripcion?.toDate?.().toISOString() ?? null,
        nextDueDate: dueDate.toISOString(),
        paymentStatus,
      },
    });
  } catch (err) {
    if (err instanceof AdminNotConfiguredError) {
      return NextResponse.json(
        { error: "La consulta aún no está disponible (Firebase pendiente de configurar)." },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { error: "No se pudo completar la consulta. Intenta más tarde." },
      { status: 500 },
    );
  }
}
