/**
 * MOCK DATA — reemplazado por Firestore en Fase 7 (CMS).
 * No mezclar con datos reales; todo lo aquí definido migra a `services/*.service.ts`.
 */
import type {
  Achievement,
  Announcement,
  HeroContent,
  Instructor,
  Schedule,
  Service,
  Statistics,
} from "@/types/content";

export const mockHero: HeroContent = {
  eyebrow: "Karate-Do · Villa Alianza",
  title: "Forja tu disciplina.",
  subtitle:
    "Entrenamiento de artes marciales con estructura, técnica y comunidad real. De la primera clase al tatami de competencia.",
  primaryCtaLabel: "Inscribirme",
  primaryCtaUrl: "/inscripcion",
  secondaryCtaLabel: "Hablar por WhatsApp",
  secondaryCtaUrl: "whatsapp",
};

export const mockAnnouncement: Announcement = {
  id: "temp-vacacional-2026",
  title: "Inscripciones abiertas",
  subtitle: "Temporada Vacacional — Agosto 2026",
  ctaLabel: "Inscribirme ahora",
  ctaUrl: "/inscripcion",
  status: "published",
  priority: 1,
};

export const mockAchievement: Achievement = {
  id: "gold-2026",
  title: "DojoKibō se llevó el oro",
  description:
    "Nuestros atletas subieron al podio más alto en Kumite y Kata, representando la disciplina del dojo frente a los mejores competidores de la región.",
  athleteName: "Equipo DojoKibō",
  championshipName: "Campeonato Regional de Karate",
  location: "Venezuela",
  date: "2026-05-10",
  category: "Kumite / Kata",
  medal: "gold",
  featured: true,
};

export const mockServices: Service[] = [
  {
    id: "karate-do",
    name: "Karate-Do",
    slug: "karate-do",
    description:
      "Formación tradicional en Karate: técnica, katas y filosofía marcial, desde los fundamentos hasta grados avanzados.",
    ageLabel: "Todas las edades",
    level: "Principiante a avanzado",
    features: ["Katas tradicionales", "Sistema de cinturones", "Instructores homologados FVKD"],
  },
  {
    id: "kumite",
    name: "Kumite Competitivo",
    slug: "kumite-competitivo",
    description:
      "Entrenamiento enfocado en combate deportivo para alumnos que buscan representar al dojo en campeonatos.",
    ageLabel: "+10 años",
    level: "Intermedio a avanzado",
    features: ["Preparación para torneos", "Trabajo táctico", "Condición física específica"],
  },
  {
    id: "pre-karate",
    name: "Pre-Karate",
    slug: "pre-karate",
    description:
      "Primer acercamiento al arte marcial para los más pequeños: coordinación, disciplina y juego estructurado.",
    ageLabel: "Menores de 5 años",
    level: "Iniciación",
    features: ["Motricidad y coordinación", "Valores del dojo", "Clases dinámicas"],
  },
  {
    id: "defensas",
    name: "Defensas",
    slug: "defensas",
    description:
      "Técnicas de defensa personal aplicadas, pensadas para situaciones reales fuera del tatami.",
    ageLabel: "Juvenil y adulto",
    level: "Todos los niveles",
    features: ["Situaciones reales", "Trabajo en pareja", "Confianza y reacción"],
  },
];

export const mockSchedules: Schedule[] = [
  {
    id: "pre-karate",
    title: "Pre-Karate",
    ageLabel: "Menores de 5 años",
    days: ["Martes", "Jueves"],
    startTime: "4:00 PM",
    endTime: "5:00 PM",
    enrollmentPriceUsd: 15,
    monthlyPriceUsd: 20,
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
  },
];

export const mockInstructors: Instructor[] = [
  {
    id: "leonardo-diaz",
    name: "Leonardo Díaz",
    role: "Sensei Director",
    rank: "3er Dan",
    certification: "Instructor Homologado FVKD",
  },
  {
    id: "edwin-santiago",
    name: "Edwin Santiago",
    role: "Sensei Auxiliar",
    rank: "1er Dan",
  },
  {
    id: "arturo-marin",
    name: "Arturo Marín",
    role: "Instructor / Asistente",
    rank: "SH",
  },
];

export const mockStatistics: Statistics = {
  championships: 12,
  medals: 25,
  beltsDelivered: 300,
  activeStudents: 100,
};
