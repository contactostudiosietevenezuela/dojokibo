import { StatCard } from "@/components/ui/StatCard";
import type { Statistics } from "@/types/content";

export function StatisticsSection({ stats }: { stats: Statistics }) {
  return (
    <section className="border-b border-white/10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-16 sm:grid-cols-4">
        <StatCard value={`+${stats.activeStudents}`} label="Atletas activos" />
        <StatCard value={String(stats.medals)} label="Medallas" />
        <StatCard value={String(stats.championships)} label="Campeonatos" />
        <StatCard value={`${stats.beltsDelivered}+`} label="Cinturones" />
      </div>
    </section>
  );
}
