import "server-only";
import { initializeApp, getApps, cert, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import { getAuth, type Auth } from "firebase-admin/auth";

export class AdminNotConfiguredError extends Error {
  constructor() {
    super("Firebase Admin no está configurado (faltan FIREBASE_ADMIN_* en .env.local).");
    this.name = "AdminNotConfiguredError";
  }
}

const isConfigured = Boolean(
  process.env.FIREBASE_ADMIN_PROJECT_ID &&
    process.env.FIREBASE_ADMIN_CLIENT_EMAIL &&
    process.env.FIREBASE_ADMIN_PRIVATE_KEY,
);

// La credencial solo se construye si las tres variables están presentes,
// para que importar este módulo nunca lance de forma síncrona (rompía el
// proceso de `next dev` entero cuando faltaba `.env.local`). El error se
// difiere a la primera llamada real (`getAdminDb()`), que cada route handler
// puede capturar y convertir en una respuesta controlada.
function getAdminApp(): App | null {
  if (!isConfigured) return null;
  if (getApps().length) return getApps()[0];

  return initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
      clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    }),
  });
}

export const adminApp = getAdminApp();

let cachedDb: Firestore | null = null;
let cachedAuth: Auth | null = null;

export function getAdminDb(): Firestore {
  if (!adminApp) throw new AdminNotConfiguredError();
  if (!cachedDb) cachedDb = getFirestore(adminApp);
  return cachedDb;
}

export function getAdminAuth(): Auth {
  if (!adminApp) throw new AdminNotConfiguredError();
  if (!cachedAuth) cachedAuth = getAuth(adminApp);
  return cachedAuth;
}
