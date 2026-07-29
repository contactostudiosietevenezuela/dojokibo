import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type QueryConstraint,
} from "firebase/firestore";
import { db } from "./client";
import { stripUndefined } from "@/lib/utils";

/**
 * Fábrica de operaciones CRUD tipadas para una colección de Firestore.
 * Mantiene la separación Component → Service → Firebase de ARCHITECTURE.md.md §4:
 * ningún componente debe llamar `firebase/firestore` directamente.
 */
export function createCrudService<T extends { id: string }>(collectionName: string) {
  const col = collection(db, collectionName);

  return {
    async list(...constraints: QueryConstraint[]): Promise<T[]> {
      const q = constraints.length ? query(col, ...constraints) : query(col, orderBy("order", "asc"));
      const snapshot = await getDocs(q);
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
    },

    async get(id: string): Promise<T | null> {
      const snap = await getDoc(doc(db, collectionName, id));
      return snap.exists() ? ({ id: snap.id, ...snap.data() } as T) : null;
    },

    async create(data: Omit<T, "id" | "createdAt" | "updatedAt">): Promise<string> {
      const ref = await addDoc(
        col,
        stripUndefined({
          ...data,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        }),
      );
      return ref.id;
    },

    async update(id: string, data: Partial<Omit<T, "id" | "createdAt">>): Promise<void> {
      await updateDoc(
        doc(db, collectionName, id),
        stripUndefined({
          ...data,
          updatedAt: serverTimestamp(),
        }),
      );
    },

    async remove(id: string): Promise<void> {
      await deleteDoc(doc(db, collectionName, id));
    },

    async setSingleton(id: string, data: Record<string, unknown>): Promise<void> {
      await setDoc(
        doc(db, collectionName, id),
        stripUndefined({ ...data, updatedAt: serverTimestamp() }),
        { merge: true },
      );
    },
  };
}
