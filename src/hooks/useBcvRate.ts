"use client";

import { useEffect, useState } from "react";

type BcvState =
  | { status: "loading" }
  | { status: "success"; rate: number; date: string; source: string }
  | { status: "error"; message: string };

/** Consume `/api/bcv` (nunca la fuente externa directamente, evita CORS). */
export function useBcvRate() {
  const [state, setState] = useState<BcvState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    fetch("/api/bcv")
      .then(async (res) => {
        const body = await res.json();
        if (cancelled) return;
        if (!res.ok) {
          setState({ status: "error", message: body.error ?? "No se pudo obtener la tasa BCV." });
          return;
        }
        setState({ status: "success", rate: body.rate, date: body.date, source: body.source });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error", message: "No se pudo obtener la tasa BCV." });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
