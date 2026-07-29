import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Firestore rechaza `undefined` como valor de campo (a diferencia de `null`).
 * Los formularios con campos condicionales (ej. representante solo si el
 * alumno es menor de edad) terminan enviando `undefined` para los campos no
 * registrados — filtrarlos antes de escribir evita el error en runtime.
 */
export function stripUndefined<T extends Record<string, unknown>>(obj: T): T {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as T;
}
