import type { Timestamp } from "firebase/firestore";

export type AdminRole = "super_admin" | "sensei" | "staff";

export interface AdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: AdminRole;
  active: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type StudentStatus = "pending" | "active" | "inactive" | "rejected";

/** Documento administrativo completo — NUNCA legible públicamente. */
export interface Student {
  id: string;
  nombreAlumno: string;
  cedulaAlumno?: string;
  nombreRepresentante?: string;
  cedulaRepresentante?: string;
  telefonoContacto?: string;
  modalidad: string;
  cinturon: string;
  fechaInscripcion: Timestamp;
  estado: StudentStatus;
  instructorId?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type PublicPaymentStatus = "paid" | "pending" | "overdue";

/**
 * Representación mínima consultable por cédula vía endpoint seguro.
 * Nunca se expone directamente como colección legible por `cedula`.
 */
export interface StudentPublic {
  studentId: string;
  displayName: string;
  status: "active" | "inactive" | "pending";
  belt: string;
  modality: string;
  enrollmentDate: Timestamp;
  currentPeriod: string;
  nextDueDate: Timestamp;
  paymentStatus: PublicPaymentStatus;
}

export type EnrollmentStatus = "pending" | "under_review" | "approved" | "rejected";

export interface Enrollment {
  id: string;
  studentId?: string;
  studentName: string;
  studentCedula?: string;
  representativeName?: string;
  representativeCedula?: string;
  phone: string;
  modality: string;
  package: string;
  paymentReference?: string;
  amountUsd?: number;
  amountVes?: number;
  exchangeRate?: number;
  exchangeRateDate?: Timestamp;
  exchangeRateSource?: string;
  status: EnrollmentStatus;
  reviewedBy?: string;
  reviewedAt?: Timestamp;
  notes?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type PaymentStatus = "pending" | "paid" | "overdue" | "partial" | "cancelled";
export type PaymentMethod = "pago_movil" | "transferencia" | "cash" | "other";

export interface Payment {
  id: string;
  studentId: string;
  period: string;
  amountUsd: number;
  amountVes: number;
  exchangeRate: number;
  exchangeRateDate: Timestamp;
  exchangeRateSource: string;
  paymentMethod: PaymentMethod;
  reference?: string;
  status: PaymentStatus;
  verifiedBy?: string;
  verifiedAt?: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface PaymentPeriod {
  id: string;
  studentId: string;
  year: number;
  month: number;
  dueDate: Timestamp;
  amountUsd: number;
  status: "pending" | "paid" | "overdue" | "partial";
  paymentId?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface BillingSettings {
  dueDay: number;
  currency: "USD";
  gracePeriodDays: number;
  enabled: boolean;
}

export interface AnnouncementDoc {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  status: "draft" | "published";
  priority: number;
  startAt?: Timestamp;
  endAt?: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface ServiceDoc {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl?: string;
  ageMin?: number;
  ageMax?: number;
  active: boolean;
  order: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface ScheduleDoc {
  id: string;
  serviceId?: string;
  title: string;
  ageLabel?: string;
  days: string[];
  startTime: string;
  endTime: string;
  enrollmentPriceUsd?: number;
  monthlyPriceUsd?: number;
  active: boolean;
  order: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface InstructorDoc {
  id: string;
  name: string;
  role: string;
  rank?: string;
  certification?: string;
  bio?: string;
  imageUrl?: string;
  active: boolean;
  order: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface AchievementDoc {
  id: string;
  title: string;
  description?: string;
  athleteName?: string;
  championshipName?: string;
  location?: string;
  date?: Timestamp;
  category?: string;
  medal: "gold" | "silver" | "bronze" | "other";
  imageUrl?: string;
  featured: boolean;
  active: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface StatisticsDoc {
  championships: number;
  medals: number;
  beltsDelivered: number;
  activeStudents?: number;
  yearsActive?: number;
  updatedAt: Timestamp;
}

export interface HeroContentDoc {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primaryCtaLabel: string;
  primaryCtaUrl: string;
  secondaryCtaLabel?: string;
  secondaryCtaUrl?: string;
  backgroundImage?: string;
  active: boolean;
  updatedAt: Timestamp;
}

export interface AuditLog {
  id: string;
  actorId: string;
  action: string;
  entity: string;
  entityId: string;
  before?: unknown;
  after?: unknown;
  timestamp: Timestamp;
}
