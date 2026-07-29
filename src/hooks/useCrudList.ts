"use client";

import { useCallback, useEffect, useState } from "react";

interface CrudService<T extends { id: string }> {
  list: () => Promise<T[]>;
  remove: (id: string) => Promise<void>;
}

type ListState<T> =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; items: T[] };

/** Estado compartido de listar/eliminar para las páginas CRUD del dashboard. */
export function useCrudList<T extends { id: string }>(service: CrudService<T>) {
  const [state, setState] = useState<ListState<T>>({ kind: "loading" });
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setState({ kind: "loading" });
    try {
      const items = await service.list();
      setState({ kind: "ready", items });
    } catch {
      setState({ kind: "error", message: "No se pudieron cargar los datos." });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const handleRemove = async (id: string) => {
    setDeletingId(id);
    try {
      await service.remove(id);
      await reload();
    } finally {
      setDeletingId(null);
    }
  };

  return { state, reload, deletingId, handleRemove };
}
