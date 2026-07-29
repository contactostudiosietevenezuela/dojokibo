/**
 * Lógica de mensualidades por período calendario.
 * Nunca usar "fecha + 30 días" — el cobro es el `dueDay` de cada mes calendario.
 */

export interface BillingRules {
  dueDay: number;
  gracePeriodDays: number;
}

export const defaultBillingRules: BillingRules = {
  dueDay: 5,
  gracePeriodDays: 0,
};

export interface PeriodRef {
  year: number;
  month: number; // 1-12
}

/** Vencimiento real de un período, ajustado si el mes no tiene `dueDay` días (ej. Feb 30 -> último día). */
export function getDueDate(period: PeriodRef, rules: BillingRules = defaultBillingRules): Date {
  const daysInMonth = new Date(period.year, period.month, 0).getDate();
  const day = Math.min(rules.dueDay, daysInMonth);
  return new Date(period.year, period.month - 1, day);
}

/** Período calendario al que pertenece una fecha de inscripción. */
export function getEnrollmentPeriod(enrollmentDate: Date): PeriodRef {
  return { year: enrollmentDate.getFullYear(), month: enrollmentDate.getMonth() + 1 };
}

export function getNextPeriod(period: PeriodRef): PeriodRef {
  return period.month === 12 ? { year: period.year + 1, month: 1 } : { year: period.year, month: period.month + 1 };
}

export type ComputedPaymentStatus = "paid" | "pending" | "overdue";

export function computeStatus(
  dueDate: Date,
  paid: boolean,
  now: Date = new Date(),
  rules: BillingRules = defaultBillingRules,
): ComputedPaymentStatus {
  if (paid) return "paid";
  const graceMs = rules.gracePeriodDays * 24 * 60 * 60 * 1000;
  return now.getTime() > dueDate.getTime() + graceMs ? "overdue" : "pending";
}
