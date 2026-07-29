import { doc, runTransaction, serverTimestamp, where } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { createCrudService } from "@/lib/firebase/crud";
import { normalizeCedula } from "@/lib/cedula";
import { logAction } from "@/services/auditLog.service";
import type { Enrollment, Student } from "@/types/firestore";

export const studentsService = createCrudService<Student>("students");

export async function listStudents() {
  // `students` no tiene campo `order`; listar por nombre.
  const { collection, getDocs, orderBy, query } = await import("firebase/firestore");
  const snapshot = await getDocs(query(collection(db, "students"), orderBy("nombreAlumno", "asc")));
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Student);
}

export async function findStudentByCedula(cedula: string) {
  const { collection, getDocs, limit, query: q } = await import("firebase/firestore");
  const snapshot = await getDocs(q(collection(db, "students"), where("cedulaAlumno", "==", cedula), limit(1)));
  return snapshot.empty ? null : ({ id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Student);
}

/**
 * Flujo de aprobación (MASTER_PROMPT.md §22): una inscripción aprobada
 * crea (o reactiva) el Student correspondiente con estado "active".
 * No es una transacción atómica multi-colección real (Firestore client SDK
 * limita `runTransaction` a lecturas/escrituras dentro de la misma llamada,
 * lo cual sí se respeta aquí), pero mantiene ambas escrituras consistentes
 * ante un fallo de red a mitad de camino sería el siguiente paso con Cloud
 * Functions si el volumen lo justifica.
 */
export async function activateStudentFromEnrollment(enrollment: Enrollment, reviewedBy: string): Promise<string> {
  const enrollmentRef = doc(db, "enrollments", enrollment.id);

  return runTransaction(db, async (tx) => {
    const isNewStudent = !enrollment.studentId;
    const studentRef = enrollment.studentId
      ? doc(db, "students", enrollment.studentId)
      : doc(db, "students", crypto.randomUUID());
    const studentId = studentRef.id;

    tx.set(
      studentRef,
      {
        nombreAlumno: enrollment.studentName,
        cedulaAlumno: enrollment.studentCedula ? normalizeCedula(enrollment.studentCedula) : null,
        nombreRepresentante: enrollment.representativeName ?? null,
        cedulaRepresentante: enrollment.representativeCedula
          ? normalizeCedula(enrollment.representativeCedula)
          : null,
        telefonoContacto: enrollment.phone,
        modalidad: enrollment.modality,
        ...(isNewStudent ? { cinturon: "Blanco", fechaInscripcion: serverTimestamp(), createdAt: serverTimestamp() } : {}),
        estado: "active",
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );

    tx.update(enrollmentRef, {
      status: "approved",
      studentId,
      reviewedBy,
      reviewedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return studentId;
  }).then(async (studentId) => {
    await logAction({
      actorId: reviewedBy,
      action: "enrollment.approve",
      entity: "student",
      entityId: studentId,
      after: { estado: "active", origenEnrollmentId: enrollment.id },
    }).catch(() => {});
    return studentId;
  });
}
