export type BcvResult =
  | { status: "success"; rate: number; date: string; source: string }
  | { status: "error"; message: string };

const BCV_ENDPOINT = "https://ve.dolarapi.com/v1/dolares/oficial";

interface DolarApiResponse {
  fuente: string;
  promedio: number | null;
  fechaActualizacion: string;
}

/**
 * Tasa oficial BCV vía dolarapi.com (público, gratuito, sin API key).
 * Nunca debe registrarse un pago con una tasa "adivinada": si esto falla,
 * el formulario debe bloquear el envío o marcar la tasa como pendiente
 * de verificación manual — nunca inventar un valor.
 */
export async function getBcvRate(): Promise<BcvResult> {
  try {
    const res = await fetch(BCV_ENDPOINT, { next: { revalidate: 3600 } });
    if (!res.ok) {
      return { status: "error", message: "La fuente BCV no respondió correctamente." };
    }

    const data: DolarApiResponse = await res.json();
    if (!data.promedio || data.promedio <= 0) {
      return { status: "error", message: "La fuente BCV no devolvió una tasa válida." };
    }

    return {
      status: "success",
      rate: data.promedio,
      date: data.fechaActualizacion,
      source: "BCV (dolarapi.com)",
    };
  } catch {
    return { status: "error", message: "No se pudo obtener la tasa BCV." };
  }
}
