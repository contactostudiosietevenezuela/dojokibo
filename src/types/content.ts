export interface HeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaUrl: string;
  secondaryCtaLabel: string;
  secondaryCtaUrl: string;
}

export interface Announcement {
  id: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  status: "draft" | "published";
  priority: number;
  startAt?: string;
  endAt?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description?: string;
  athleteName?: string;
  championshipName?: string;
  location?: string;
  date?: string;
  category?: string;
  medal: "gold" | "silver" | "bronze" | "other";
  featured: boolean;
  imageUrl?: string;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  ageLabel: string;
  level: string;
  features: string[];
}

export interface Schedule {
  id: string;
  title: string;
  ageLabel: string;
  days: string[];
  startTime: string;
  endTime: string;
  enrollmentPriceUsd: number;
  monthlyPriceUsd: number;
}

export interface Instructor {
  id: string;
  name: string;
  role: string;
  rank?: string;
  certification?: string;
  bio?: string;
  imageUrl?: string;
}

export interface Statistics {
  championships: number;
  medals: number;
  beltsDelivered: number;
  activeStudents: number;
}
