export interface ConsultationResult {
  displayName: string;
  status: "pending" | "active" | "inactive" | "rejected";
  belt: string;
  modality: string;
  enrollmentDate: string | null;
  nextDueDate: string;
  paymentStatus: "paid" | "pending" | "overdue";
}

export type ConsultationResponse =
  | { status: "found"; data: ConsultationResult }
  | { status: "not_found" }
  | { status: "rate_limited" }
  | { status: "error"; message: string };

export async function consultByCedula(cedula: string): Promise<ConsultationResponse> {
  try {
    const res = await fetch("/api/consulta", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cedula }),
    });

    if (res.status === 429) return { status: "rate_limited" };
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      return { status: "error", message: body.error ?? "No se pudo completar la consulta." };
    }

    const body = await res.json();
    if (!body.found) return { status: "not_found" };
    return { status: "found", data: body.student };
  } catch {
    return { status: "error", message: "Verifica tu conexión e inténtalo de nuevo." };
  }
}
