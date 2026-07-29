import { NextResponse } from "next/server";
import { getBcvRate } from "@/services/bcv.service";

export const runtime = "nodejs";

/** Expone la tasa BCV al cliente vía nuestro propio dominio (evita CORS y cachea server-side). */
export async function GET() {
  const result = await getBcvRate();
  if (result.status === "error") {
    return NextResponse.json({ error: result.message }, { status: 502 });
  }
  return NextResponse.json(result);
}
