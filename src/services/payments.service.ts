import { collection, getDocs, orderBy, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { createCrudService } from "@/lib/firebase/crud";
import { logAction } from "@/services/auditLog.service";
import type { Payment } from "@/types/firestore";

export const paymentsService = createCrudService<Payment>("payments");

export async function listPayments() {
  const snapshot = await getDocs(query(collection(db, "payments"), orderBy("createdAt", "desc")));
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Payment);
}

export async function listPaymentsByStudent(studentId: string) {
  const snapshot = await getDocs(
    query(collection(db, "payments"), where("studentId", "==", studentId), orderBy("createdAt", "desc")),
  );
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Payment);
}

export interface NewPaymentInput {
  studentId: string;
  period: string;
  amountUsd: number;
  amountVes: number;
  exchangeRate: number;
  exchangeRateDate: string;
  exchangeRateSource: string;
  paymentMethod: Payment["paymentMethod"];
  reference?: string;
  verifiedBy: string;
}

/**
 * Registra un pago ya verificado por el Sensei — snapshot de tasa BCV
 * congelado al momento del registro (ARCHITECTURE.md.md §18): nunca se
 * recalcula con la tasa vigente en el futuro.
 */
export async function registerPayment(input: NewPaymentInput) {
  const { serverTimestamp, Timestamp } = await import("firebase/firestore");
  const paymentId = await paymentsService.create({
    studentId: input.studentId,
    period: input.period,
    amountUsd: input.amountUsd,
    amountVes: input.amountVes,
    exchangeRate: input.exchangeRate,
    exchangeRateDate: Timestamp.fromDate(new Date(input.exchangeRateDate)),
    exchangeRateSource: input.exchangeRateSource,
    paymentMethod: input.paymentMethod,
    reference: input.reference,
    status: "paid",
    verifiedBy: input.verifiedBy,
    verifiedAt: serverTimestamp() as unknown as Payment["verifiedAt"],
  });

  logAction({
    actorId: input.verifiedBy,
    action: "payment.register",
    entity: "payment",
    entityId: paymentId,
    after: { studentId: input.studentId, period: input.period, amountUsd: input.amountUsd },
  }).catch(() => {});

  return paymentId;
}
