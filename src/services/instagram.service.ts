export interface InstagramPost {
  id: string;
  mediaUrl: string;
  permalink: string;
  caption?: string;
}

export type InstagramResult =
  | { status: "success"; posts: InstagramPost[] }
  | { status: "empty" }
  | { status: "error"; message: string };

/**
 * Encapsula la integración con Instagram. La UI nunca debe conocer los
 * detalles de la API — solo consume este resultado tipado.
 * Sin credenciales configuradas todavía (Fase 8): retorna estado "empty".
 */
export async function getRecentInstagramPosts(): Promise<InstagramResult> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) {
    return { status: "empty" };
  }

  try {
    // Implementación real pendiente de Fase 8 (Integraciones).
    return { status: "empty" };
  } catch {
    return { status: "error", message: "No se pudo cargar Instagram." };
  }
}
