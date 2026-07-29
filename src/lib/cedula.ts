/**
 * Normaliza una cédula al formato canónico de almacenamiento (ej. "V99999999").
 * Debe aplicarse tanto al escribir (students, enrollments) como al consultar,
 * o las búsquedas por igualdad en Firestore no encontrarán coincidencias.
 */
export function normalizeCedula(raw: string): string {
  return raw.trim().toUpperCase().replace(/[\s-]/g, "");
}
