import { Badge } from "./Badge";

export type PaymentStatus = "paid" | "pending" | "overdue" | "partial" | "cancelled";
export type StudentStatus = "pending" | "under_review" | "approved" | "rejected" | "active" | "inactive";

const paymentLabels: Record<PaymentStatus, { label: string; variant: "success" | "warning" | "danger" | "default" | "outline" }> = {
  paid: { label: "Solvente", variant: "success" },
  pending: { label: "Pendiente", variant: "warning" },
  overdue: { label: "Vencido", variant: "danger" },
  partial: { label: "Parcial", variant: "warning" },
  cancelled: { label: "Cancelado", variant: "outline" },
};

const studentLabels: Record<StudentStatus, { label: string; variant: "success" | "warning" | "danger" | "default" | "outline" }> = {
  pending: { label: "Pendiente", variant: "warning" },
  under_review: { label: "En revisión", variant: "warning" },
  approved: { label: "Aprobado", variant: "success" },
  rejected: { label: "Rechazado", variant: "danger" },
  active: { label: "Activo", variant: "success" },
  inactive: { label: "Inactivo", variant: "outline" },
};

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const { label, variant } = paymentLabels[status];
  return <Badge variant={variant}>{label}</Badge>;
}

export function StudentStatusBadge({ status }: { status: StudentStatus }) {
  const { label, variant } = studentLabels[status];
  return <Badge variant={variant}>{label}</Badge>;
}
