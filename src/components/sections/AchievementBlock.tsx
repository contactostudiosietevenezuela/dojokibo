import Image from "next/image";
import { Trophy } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Achievement } from "@/types/content";

const medalLabel: Record<Achievement["medal"], string> = {
  gold: "Oro",
  silver: "Plata",
  bronze: "Bronce",
  other: "Reconocimiento",
};

export function AchievementBlock({ achievement }: { achievement: Achievement }) {
  return (
    <section className="border-b border-white/10 bg-graphite">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16 sm:flex-row sm:items-center sm:gap-12">
        {achievement.imageUrl ? (
          <div className="relative size-20 shrink-0 overflow-hidden rounded-full border border-red/40">
            <Image src={achievement.imageUrl} alt="" fill className="object-cover" />
          </div>
        ) : (
          <div className="flex size-20 shrink-0 items-center justify-center rounded-full border border-red/40 bg-red/10">
            <Trophy className="size-9 text-red" aria-hidden />
          </div>
        )}

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="red">{medalLabel[achievement.medal]}</Badge>
            {achievement.category && <Badge variant="outline">{achievement.category}</Badge>}
          </div>
          <h2 className="font-display text-3xl uppercase leading-tight tracking-tight sm:text-4xl">
            {achievement.title}
          </h2>
          {achievement.description && (
            <p className="max-w-2xl text-sm text-gray sm:text-base">{achievement.description}</p>
          )}
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs uppercase tracking-wide text-gray-dim">
            {achievement.championshipName && <span>{achievement.championshipName}</span>}
            {achievement.location && <span>{achievement.location}</span>}
            {achievement.date && (
              <span>
                {new Date(achievement.date).toLocaleDateString("es-VE", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
