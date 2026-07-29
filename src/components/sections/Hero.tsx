import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { getWhatsappUrl } from "@/config/site";
import type { Announcement, HeroContent } from "@/types/content";

export function Hero({ hero, announcement }: { hero: HeroContent; announcement?: Announcement }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 pt-16">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(220,38,38,0.12),transparent_55%)]" />
      <div className="absolute -right-24 top-24 -z-10 h-96 w-96 rotate-12 border border-white/5" aria-hidden />

      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20 sm:py-28">
        {announcement && announcement.status === "published" && (
          <Link
            href={announcement.ctaUrl ?? "/inscripcion"}
            className="inline-flex w-fit items-center gap-2 rounded-sm border border-red/40 bg-red/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-red transition-colors hover:bg-red/20"
          >
            {announcement.title}
            {announcement.subtitle && <span className="text-white/70">· {announcement.subtitle}</span>}
            <ArrowRight className="size-3.5" />
          </Link>
        )}

        <div className="flex flex-col gap-6">
          <Badge variant="outline" className="w-fit">
            {hero.eyebrow}
          </Badge>
          <h1 className="max-w-3xl font-display text-6xl uppercase leading-[0.9] tracking-tight sm:text-8xl">
            {hero.title}
          </h1>
          <p className="max-w-xl text-lg text-gray">{hero.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link href={hero.primaryCtaUrl}>
            <Button size="lg">{hero.primaryCtaLabel}</Button>
          </Link>
          <a href={getWhatsappUrl("Hola, quiero información sobre DojoKibō")} target="_blank" rel="noopener noreferrer">
            <Button size="lg" variant="outline">
              {hero.secondaryCtaLabel}
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
