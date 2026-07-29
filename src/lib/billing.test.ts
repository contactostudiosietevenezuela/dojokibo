import { describe, expect, it } from "vitest";
import { computeStatus, getDueDate, getEnrollmentPeriod, getNextPeriod } from "./billing";

describe("getDueDate", () => {
  it("usa el día 5 del período por defecto", () => {
    expect(getDueDate({ year: 2026, month: 3 })).toEqual(new Date(2026, 2, 5));
  });

  it("ajusta el día si el mes tiene menos días que dueDay", () => {
    // Febrero 2026 (no bisiesto) tiene 28 días; dueDay=30 -> cae en 28
    expect(getDueDate({ year: 2026, month: 2 }, { dueDay: 30, gracePeriodDays: 0 })).toEqual(
      new Date(2026, 1, 28),
    );
  });

  it("respeta meses de 29, 30 y 31 días", () => {
    expect(getDueDate({ year: 2028, month: 2 })).toEqual(new Date(2028, 1, 5)); // bisiesto, 29 días
    expect(getDueDate({ year: 2026, month: 4 })).toEqual(new Date(2026, 3, 5)); // 30 días
    expect(getDueDate({ year: 2026, month: 1 })).toEqual(new Date(2026, 0, 5)); // 31 días
  });
});

describe("getEnrollmentPeriod / getNextPeriod", () => {
  it("alumno inscrito antes del día 5 pertenece al período del mes actual", () => {
    expect(getEnrollmentPeriod(new Date(2026, 2, 3))).toEqual({ year: 2026, month: 3 });
  });

  it("alumno inscrito después del día 5 también pertenece al período calendario del mes actual", () => {
    expect(getEnrollmentPeriod(new Date(2026, 2, 20))).toEqual({ year: 2026, month: 3 });
  });

  it("avanza correctamente de diciembre a enero", () => {
    expect(getNextPeriod({ year: 2026, month: 12 })).toEqual({ year: 2027, month: 1 });
  });
});

describe("computeStatus", () => {
  const due = new Date(2026, 2, 5);

  it("pago realizado -> paid", () => {
    expect(computeStatus(due, true, new Date(2026, 2, 10))).toBe("paid");
  });

  it("pago pendiente antes del vencimiento -> pending", () => {
    expect(computeStatus(due, false, new Date(2026, 2, 4))).toBe("pending");
  });

  it("pago pendiente después del vencimiento -> overdue", () => {
    expect(computeStatus(due, false, new Date(2026, 2, 6))).toBe("overdue");
  });

  it("respeta días de gracia configurados", () => {
    const rules = { dueDay: 5, gracePeriodDays: 3 };
    expect(computeStatus(due, false, new Date(2026, 2, 7), rules)).toBe("pending");
    expect(computeStatus(due, false, new Date(2026, 2, 9), rules)).toBe("overdue");
  });
});
