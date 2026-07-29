"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card, Input, Select } from "@/components/ui";
import { StudentStatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/States";
import { listStudents } from "@/services/students.service";
import type { Student, StudentStatus } from "@/types/firestore";

export default function AdminAlumnosPage() {
  const [state, setState] = useState<
    { kind: "loading" } | { kind: "error"; message: string } | { kind: "ready"; items: Student[] }
  >({ kind: "loading" });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StudentStatus | "">("");

  useEffect(() => {
    listStudents()
      .then((items) => setState({ kind: "ready", items }))
      .catch(() => setState({ kind: "error", message: "No se pudieron cargar los alumnos." }));
  }, []);

  const filtered = useMemo(() => {
    if (state.kind !== "ready") return [];
    return state.items.filter((s) => {
      const matchesSearch =
        !search ||
        s.nombreAlumno.toLowerCase().includes(search.toLowerCase()) ||
        s.cedulaAlumno?.includes(search);
      const matchesStatus = !statusFilter || s.estado === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [state, search, statusFilter]);

  return (
    <>
      <PageHeader title="Alumnos" description="Listado, filtros y perfil administrativo." />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="max-w-xs flex-1">
          <Input
            placeholder="Buscar por nombre o cédula…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="max-w-[200px]">
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as StudentStatus | "")}>
            <option value="">Todos los estados</option>
            <option value="active">Activo</option>
            <option value="inactive">Inactivo</option>
            <option value="pending">Pendiente</option>
            <option value="rejected">Rechazado</option>
          </Select>
        </div>
      </div>

      {state.kind === "loading" && <LoadingState label="Cargando alumnos…" />}
      {state.kind === "error" && <ErrorState description={state.message} />}

      {state.kind === "ready" && filtered.length === 0 && (
        <EmptyState
          title="Sin alumnos"
          description="Los alumnos aparecen aquí cuando se aprueba su inscripción desde /admin/inscripciones."
        />
      )}

      {state.kind === "ready" && filtered.length > 0 && (
        <div className="flex flex-col gap-2">
          {filtered.map((s) => (
            <Link key={s.id} href={`/admin/alumnos/${s.id}`}>
              <Card className="flex items-center justify-between gap-4 p-4 transition-colors hover:border-red/40">
                <div>
                  <p className="font-semibold text-white">{s.nombreAlumno}</p>
                  <p className="text-sm text-gray">
                    {s.cedulaAlumno ?? "Sin cédula"} · {s.modalidad} · {s.cinturon}
                  </p>
                </div>
                <StudentStatusBadge status={s.estado} />
              </Card>
            </Link>
          ))}
        </div>
      )}

      {state.kind === "ready" && (
        <p className="mt-4 flex items-center gap-1.5 text-xs text-gray-dim">
          <Search className="size-3.5" /> {filtered.length} de {state.items.length} alumnos
        </p>
      )}
    </>
  );
}
