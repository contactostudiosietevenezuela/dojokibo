import { doc, getDoc, where } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { createCrudService } from "@/lib/firebase/crud";
import type {
  AchievementDoc,
  AnnouncementDoc,
  HeroContentDoc,
  InstructorDoc,
  ScheduleDoc,
  ServiceDoc,
  StatisticsDoc,
} from "@/types/firestore";

export const announcementsService = createCrudService<AnnouncementDoc>("announcements");
export const servicesService = createCrudService<ServiceDoc>("services");
export const schedulesService = createCrudService<ScheduleDoc>("schedules");
export const instructorsService = createCrudService<InstructorDoc>("instructors");
export const achievementsService = createCrudService<AchievementDoc>("achievements");

/** `announcements` publicados y sin filtro de `order` (usa `priority`). */
export async function listPublishedAnnouncements() {
  return announcementsService.list(where("status", "==", "published"));
}

export async function listActiveServices() {
  return servicesService.list(where("active", "==", true));
}

export async function listActiveSchedules() {
  return schedulesService.list(where("active", "==", true));
}

export async function listActiveInstructors() {
  return instructorsService.list(where("active", "==", true));
}

export async function listFeaturedAchievement() {
  const items = await achievementsService.list(where("active", "==", true), where("featured", "==", true));
  return items[0] ?? null;
}

/** `statistics/main` — documento singleton. */
export async function getStatistics(): Promise<StatisticsDoc | null> {
  const snap = await getDoc(doc(db, "statistics", "main"));
  return snap.exists() ? (snap.data() as StatisticsDoc) : null;
}

export async function setStatistics(data: Omit<StatisticsDoc, "updatedAt">) {
  const { setDoc, serverTimestamp } = await import("firebase/firestore");
  await setDoc(doc(db, "statistics", "main"), { ...data, updatedAt: serverTimestamp() }, { merge: true });
}

/** `siteContent/home` — hero de la landing, documento singleton. */
export async function getHeroContent(): Promise<HeroContentDoc | null> {
  const snap = await getDoc(doc(db, "siteContent", "home"));
  return snap.exists() ? (snap.data() as HeroContentDoc) : null;
}

export async function setHeroContent(data: Omit<HeroContentDoc, "updatedAt">) {
  const { setDoc, serverTimestamp } = await import("firebase/firestore");
  await setDoc(doc(db, "siteContent", "home"), { ...data, updatedAt: serverTimestamp() }, { merge: true });
}

/** `siteContent/about` — texto narrativo de About. */
export interface AboutContent {
  title: string;
  paragraphs: string[];
}

export async function getAboutContent(): Promise<AboutContent | null> {
  const snap = await getDoc(doc(db, "siteContent", "about"));
  return snap.exists() ? (snap.data() as AboutContent) : null;
}

export async function setAboutContent(data: AboutContent) {
  const { setDoc, serverTimestamp } = await import("firebase/firestore");
  await setDoc(doc(db, "siteContent", "about"), { ...data, updatedAt: serverTimestamp() }, { merge: true });
}
