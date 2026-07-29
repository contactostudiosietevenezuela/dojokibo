import {
  addDoc,
  collection,
  serverTimestamp,
  updateDoc,
  doc,
  query,
  orderBy,
  getDocs,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { stripUndefined } from "@/lib/utils";
import { logAction } from "@/services/auditLog.service";
import type { Enrollment } from "@/types/firestore";

const COLLECTION = "enrollments";

export type NewEnrollmentInput = Pick<
  Enrollment,
  | "studentName"
  | "studentCedula"
  | "representativeName"
  | "representativeCedula"
  | "phone"
  | "modality"
  | "package"
  | "paymentReference"
  | "amountUsd"
  | "amountVes"
  | "exchangeRate"
  | "exchangeRateSource"
>;

export async function createEnrollment(input: NewEnrollmentInput) {
  const ref = await addDoc(
    collection(db, COLLECTION),
    stripUndefined({
      ...input,
      status: "pending",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }),
  );
  return ref.id;
}

export async function listEnrollments(status?: Enrollment["status"]) {
  const base = collection(db, COLLECTION);
  const q = status
    ? query(base, where("status", "==", status), orderBy("createdAt", "desc"))
    : query(base, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Enrollment);
}

export async function approveEnrollment(id: string, reviewedBy: string, notes?: string) {
  await updateDoc(doc(db, COLLECTION, id), {
    status: "approved",
    reviewedBy,
    reviewedAt: serverTimestamp(),
    notes: notes ?? null,
    updatedAt: serverTimestamp(),
  });
}

export async function rejectEnrollment(id: string, reviewedBy: string, notes?: string) {
  await updateDoc(doc(db, COLLECTION, id), {
    status: "rejected",
    reviewedBy,
    reviewedAt: serverTimestamp(),
    notes: notes ?? null,
    updatedAt: serverTimestamp(),
  });

  logAction({
    actorId: reviewedBy,
    action: "enrollment.reject",
    entity: "enrollment",
    entityId: id,
    after: { status: "rejected", notes },
  }).catch(() => {});
}
