"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase/client";
import type { AdminUser } from "@/types/firestore";

interface AdminAuthState {
  loading: boolean;
  firebaseUser: User | null;
  adminUser: AdminUser | null;
  error: string | null;
}

export function useAdminAuth(): AdminAuthState {
  const [state, setState] = useState<AdminAuthState>({
    loading: true,
    firebaseUser: null,
    adminUser: null,
    error: null,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setState({ loading: false, firebaseUser: null, adminUser: null, error: null });
        return;
      }

      try {
        const snap = await getDoc(doc(db, "users", firebaseUser.uid));
        if (!snap.exists() || snap.data().active !== true) {
          setState({
            loading: false,
            firebaseUser,
            adminUser: null,
            error: "Tu cuenta no tiene un perfil administrativo activo.",
          });
          return;
        }
        setState({
          loading: false,
          firebaseUser,
          adminUser: { uid: firebaseUser.uid, ...snap.data() } as AdminUser,
          error: null,
        });
      } catch {
        setState({
          loading: false,
          firebaseUser,
          adminUser: null,
          error: "No se pudo verificar tu perfil administrativo.",
        });
      }
    });

    return unsubscribe;
  }, []);

  return state;
}
