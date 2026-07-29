import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { stripUndefined } from "@/lib/utils";

export interface AuditLogInput {
  actorId: string;
  action: string;
  entity: string;
  entityId: string;
  before?: unknown;
  after?: unknown;
}

/**
 * Registro de solo-anexado para acciones administrativas críticas
 * (MASTER_PROMPT.md §41): aprobación/rechazo de alumnos, cambios de pago,
 * cambio de cinturón, cambio de precios, modificación/eliminación de
 * contenido. Nunca debe bloquear el flujo principal si falla — se llama
 * "fire and forget" con un catch silencioso desde cada punto de uso.
 */
export async function logAction(input: AuditLogInput): Promise<void> {
  await addDoc(
    collection(db, "auditLogs"),
    stripUndefined({
      ...input,
      timestamp: serverTimestamp(),
    }),
  );
}
