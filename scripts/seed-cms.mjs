// Seed único de contenido CMS real (no ficticio) hacia Firestore, usando el
// Admin SDK. Ejecutar una sola vez: `node scripts/seed-cms.mjs`.
import { readFileSync } from "node:fs";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

const envFile = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
const env = {};
for (const line of envFile.split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].replace(/^"|"$/g, "");
}

const app = initializeApp({
  credential: cert({
    projectId: env.FIREBASE_ADMIN_PROJECT_ID,
    clientEmail: env.FIREBASE_ADMIN_CLIENT_EMAIL,
    privateKey: env.FIREBASE_ADMIN_PRIVATE_KEY.replace(/\\n/g, "\n"),
  }),
});
const db = getFirestore(app);
const now = FieldValue.serverTimestamp();

async function seed() {
  await db.doc("siteContent/home").set({
    eyebrow: "Karate-Do · Villa Alianza",
    title: "Forja tu disciplina.",
    subtitle:
      "Entrenamiento de artes marciales con estructura, técnica y comunidad real. De la primera clase al tatami de competencia.",
    primaryCtaLabel: "Inscribirme",
    primaryCtaUrl: "/inscripcion",
    secondaryCtaLabel: "Hablar por WhatsApp",
    secondaryCtaUrl: "whatsapp",
    active: true,
    updatedAt: now,
  });

  await db.doc("siteContent/about").set({
    title: "Un dojo, una disciplina.",
    paragraphs: [
      "DojoKibō nació de una idea simple: el Karate no es solo una técnica de combate, es una estructura para formar carácter. Cada clase está pensada para que el alumno avance con disciplina real, no con promesas vacías.",
      "Bajo la guía de instructores homologados por la FVKD, entrenamos niños, jóvenes y adultos con el mismo estándar de exigencia técnica que usamos para preparar a nuestros atletas de competencia.",
      "No competimos contra nadie más que contra la versión de ayer de cada alumno. Esa es la filosofía que sostiene cada cinturón entregado en este dojo.",
    ],
    updatedAt: now,
  });

  await db.doc("announcements/temp-vacacional-2026").set({
    title: "Inscripciones abiertas",
    subtitle: "Temporada Vacacional — Agosto 2026",
    ctaLabel: "Inscribirme ahora",
    ctaUrl: "/inscripcion",
    status: "published",
    priority: 1,
    createdAt: now,
    updatedAt: now,
  });

  const services = [
    {
      id: "karate-do",
      name: "Karate-Do",
      slug: "karate-do",
      description:
        "Formación tradicional en Karate: técnica, katas y filosofía marcial, desde los fundamentos hasta grados avanzados.",
      ageMin: 5,
      ageMax: null,
      active: true,
      order: 1,
    },
    {
      id: "kumite-competitivo",
      name: "Kumite Competitivo",
      slug: "kumite-competitivo",
      description:
        "Entrenamiento enfocado en combate deportivo para alumnos que buscan representar al dojo en campeonatos.",
      ageMin: 10,
      ageMax: null,
      active: true,
      order: 2,
    },
    {
      id: "pre-karate",
      name: "Pre-Karate",
      slug: "pre-karate",
      description:
        "Primer acercamiento al arte marcial para los más pequeños: coordinación, disciplina y juego estructurado.",
      ageMin: 0,
      ageMax: 5,
      active: true,
      order: 3,
    },
    {
      id: "defensas",
      name: "Defensas",
      slug: "defensas",
      description: "Técnicas de defensa personal aplicadas, pensadas para situaciones reales fuera del tatami.",
      ageMin: 10,
      ageMax: null,
      active: true,
      order: 4,
    },
  ];
  for (const s of services) await db.doc(`services/${s.id}`).set({ ...s, createdAt: now, updatedAt: now });

  const schedules = [
    {
      id: "pre-karate",
      title: "Pre-Karate",
      ageLabel: "Menores de 5 años",
      days: ["Martes", "Jueves"],
      startTime: "4:00 PM",
      endTime: "5:00 PM",
      enrollmentPriceUsd: 15,
      monthlyPriceUsd: 20,
      active: true,
      order: 1,
    },
    {
      id: "infantil",
      title: "Infantil",
      ageLabel: "6 a 9 años",
      days: ["Lunes", "Miércoles", "Viernes"],
      startTime: "4:00 PM",
      endTime: "5:30 PM",
      enrollmentPriceUsd: 15,
      monthlyPriceUsd: 20,
      active: true,
      order: 2,
    },
    {
      id: "juvenil-adulto",
      title: "Juvenil y Adulto",
      ageLabel: "+10 años",
      days: ["Lunes", "Miércoles", "Viernes"],
      startTime: "6:00 PM",
      endTime: "7:30 PM",
      enrollmentPriceUsd: 15,
      monthlyPriceUsd: 20,
      active: true,
      order: 3,
    },
  ];
  for (const s of schedules) await db.doc(`schedules/${s.id}`).set({ ...s, createdAt: now, updatedAt: now });

  const instructors = [
    {
      id: "leonardo-diaz",
      name: "Leonardo Díaz",
      role: "Sensei Director",
      rank: "3er Dan",
      certification: "Instructor Homologado FVKD",
      active: true,
      order: 1,
    },
    {
      id: "edwin-santiago",
      name: "Edwin Santiago",
      role: "Sensei Auxiliar",
      rank: "1er Dan",
      active: true,
      order: 2,
    },
    {
      id: "arturo-marin",
      name: "Arturo Marín",
      role: "Instructor / Asistente",
      rank: "SH",
      active: true,
      order: 3,
    },
  ];
  for (const i of instructors) await db.doc(`instructors/${i.id}`).set({ ...i, createdAt: now, updatedAt: now });

  await db.doc("achievements/gold-2026").set({
    title: "DojoKibō se llevó el oro",
    description:
      "Nuestros atletas subieron al podio más alto en Kumite y Kata, representando la disciplina del dojo frente a los mejores competidores de la región.",
    athleteName: "Equipo DojoKibō",
    championshipName: "Campeonato Regional de Karate",
    location: "Venezuela",
    date: new Date("2026-05-10"),
    category: "Kumite / Kata",
    medal: "gold",
    featured: true,
    active: true,
    createdAt: now,
    updatedAt: now,
  });

  await db.doc("statistics/main").set({
    championships: 12,
    medals: 25,
    beltsDelivered: 300,
    activeStudents: 100,
    updatedAt: now,
  });

  console.log("Seed completado.");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed falló:", err);
    process.exit(1);
  });
