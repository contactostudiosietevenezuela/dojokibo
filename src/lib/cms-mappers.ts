import type { Timestamp } from "firebase/firestore";
import type {
  AchievementDoc,
  AnnouncementDoc,
  HeroContentDoc,
  InstructorDoc,
  ScheduleDoc,
  StatisticsDoc,
} from "@/types/firestore";
import type { Announcement, Achievement, HeroContent, Instructor, Schedule, Statistics } from "@/types/content";
import type { ServiceCardData } from "@/components/sections/Services";
import type { ServiceDoc } from "@/types/firestore";

function toISO(ts?: Timestamp): string | undefined {
  return ts?.toDate ? ts.toDate().toISOString() : undefined;
}

export function mapHero(doc: HeroContentDoc | null, fallback: HeroContent): HeroContent {
  if (!doc) return fallback;
  return {
    eyebrow: doc.eyebrow ?? fallback.eyebrow,
    title: doc.title,
    subtitle: doc.subtitle ?? fallback.subtitle,
    primaryCtaLabel: doc.primaryCtaLabel,
    primaryCtaUrl: doc.primaryCtaUrl,
    secondaryCtaLabel: doc.secondaryCtaLabel ?? fallback.secondaryCtaLabel,
    secondaryCtaUrl: doc.secondaryCtaUrl ?? fallback.secondaryCtaUrl,
  };
}

export function mapAnnouncement(doc: AnnouncementDoc | undefined): Announcement | undefined {
  if (!doc) return undefined;
  return {
    id: doc.id,
    title: doc.title,
    subtitle: doc.subtitle,
    ctaLabel: doc.ctaLabel,
    ctaUrl: doc.ctaUrl,
    status: doc.status,
    priority: doc.priority,
    startAt: toISO(doc.startAt),
    endAt: toISO(doc.endAt),
  };
}

export function mapAchievement(doc: AchievementDoc | null): Achievement | null {
  if (!doc) return null;
  return {
    id: doc.id,
    title: doc.title,
    description: doc.description,
    athleteName: doc.athleteName,
    championshipName: doc.championshipName,
    location: doc.location,
    date: toISO(doc.date),
    category: doc.category,
    medal: doc.medal,
    featured: doc.featured,
    imageUrl: doc.imageUrl,
  };
}

export function mapServices(docs: ServiceDoc[]): ServiceCardData[] {
  return docs
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((d) => ({
      id: d.id,
      name: d.name,
      description: d.description,
      ageLabel: formatAgeLabel(d.ageMin, d.ageMax),
      imageUrl: d.imageUrl,
    }));
}

function formatAgeLabel(min?: number, max?: number): string | undefined {
  if (min == null && max == null) return undefined;
  if (min != null && max != null) return `${min} a ${max} años`;
  if (max != null) return `Menores de ${max} años`;
  if (min) return `+${min} años`;
  return undefined;
}

export function mapSchedules(docs: ScheduleDoc[]): Schedule[] {
  return docs
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((d) => ({
      id: d.id,
      title: d.title,
      ageLabel: d.ageLabel ?? "",
      days: d.days,
      startTime: d.startTime,
      endTime: d.endTime,
      enrollmentPriceUsd: d.enrollmentPriceUsd ?? 0,
      monthlyPriceUsd: d.monthlyPriceUsd ?? 0,
    }));
}

export function mapInstructors(docs: InstructorDoc[]): Instructor[] {
  return docs
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((d) => ({
      id: d.id,
      name: d.name,
      role: d.role,
      rank: d.rank,
      certification: d.certification,
      bio: d.bio,
      imageUrl: d.imageUrl,
    }));
}

export function mapStatistics(doc: StatisticsDoc | null): Statistics {
  return {
    championships: doc?.championships ?? 0,
    medals: doc?.medals ?? 0,
    beltsDelivered: doc?.beltsDelivered ?? 0,
    activeStudents: doc?.activeStudents ?? 0,
  };
}
