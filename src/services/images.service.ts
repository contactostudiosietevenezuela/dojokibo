import { auth } from "@/lib/firebase/client";

export type ImageUploadResult =
  | { status: "success"; url: string; thumbUrl: string }
  | { status: "error"; message: string };

/**
 * Sube una imagen del dashboard vía imgbb, a través de `/api/upload`
 * (la API key de imgbb nunca llega al cliente). Requiere sesión de
 * administrador activa — reutiliza el ID token de Firebase Auth.
 */
export async function uploadImage(file: File): Promise<ImageUploadResult> {
  const user = auth.currentUser;
  if (!user) {
    return { status: "error", message: "Debes iniciar sesión para subir imágenes." };
  }

  try {
    const idToken = await user.getIdToken();
    const formData = new FormData();
    formData.set("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      headers: { Authorization: `Bearer ${idToken}` },
      body: formData,
    });

    const body = await res.json();
    if (!res.ok) {
      return { status: "error", message: body.error ?? "No se pudo subir la imagen." };
    }

    return { status: "success", url: body.url, thumbUrl: body.thumbUrl };
  } catch {
    return { status: "error", message: "Verifica tu conexión e inténtalo de nuevo." };
  }
}
