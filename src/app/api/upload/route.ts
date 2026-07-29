import { NextResponse } from "next/server";
import { getAdminAuth } from "@/lib/firebase/admin";

export const runtime = "nodejs";

const MAX_SIZE = 5 * 1024 * 1024; // 5MB, igual que el límite que tenía storage.rules
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

/**
 * Sube una imagen a imgbb en nombre del dashboard administrativo.
 * La API key de imgbb vive SOLO aquí (server-only) — el cliente nunca la ve.
 * Requiere sesión Firebase válida (token en el header Authorization) para
 * evitar que cualquiera use este endpoint como proxy de subida anónimo.
 */
export async function POST(request: Request) {
  const apiKey = process.env.IMGBB_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "imgbb no está configurado (falta IMGBB_API_KEY)." }, { status: 503 });
  }

  const authHeader = request.headers.get("authorization");
  const idToken = authHeader?.replace("Bearer ", "");
  if (!idToken) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }

  try {
    await getAdminAuth().verifyIdToken(idToken);
  } catch {
    return NextResponse.json({ error: "Sesión inválida o expirada." }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Archivo no recibido." }, { status: 400 });
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json({ error: "Formato de imagen no permitido." }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json({ error: "La imagen supera el límite de 5MB." }, { status: 400 });
  }

  try {
    const bytes = Buffer.from(await file.arrayBuffer());
    const imgbbForm = new FormData();
    imgbbForm.set("image", bytes.toString("base64"));

    const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: "POST",
      body: imgbbForm,
    });

    const body = await res.json();
    if (!res.ok || !body.success) {
      return NextResponse.json({ error: "imgbb rechazó la subida." }, { status: 502 });
    }

    return NextResponse.json({
      url: body.data.url as string,
      thumbUrl: (body.data.thumb?.url ?? body.data.url) as string,
      deleteUrl: body.data.delete_url as string,
    });
  } catch {
    return NextResponse.json({ error: "No se pudo subir la imagen. Intenta de nuevo." }, { status: 500 });
  }
}
