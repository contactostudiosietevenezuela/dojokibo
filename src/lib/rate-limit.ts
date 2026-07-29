import "server-only";

/**
 * Rate limiter en memoria — suficiente como primera barrera anti-enumeración
 * para un solo dojo. Se reinicia en cada cold start / instancia; si el
 * tráfico crece, migrar a una store compartida (ej. Firestore o Redis).
 */
const hits = new Map<string, { count: number; resetAt: number }>();

export function isRateLimited(key: string, limit = 10, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  entry.count += 1;
  return entry.count > limit;
}
