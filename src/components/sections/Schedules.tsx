import { Clock, Calendar } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import type { Schedule } from "@/types/content";

export function Schedules({ schedules }: { schedules: Schedule[] }) {
  return (
    <section id="horarios" className="border-b border-white/10 bg-graphite">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20">
        <SectionHeader eyebrow="Horarios" title="Elige tu turno." />

        <div className="grid gap-4 sm:grid-cols-3">
          {schedules.map((schedule) => (
            <Card key={schedule.id} className="flex flex-col gap-4 p-6">
              <div>
                <h3 className="font-display text-xl uppercase tracking-wide">{schedule.title}</h3>
                <p className="text-xs uppercase tracking-wide text-gray-dim">{schedule.ageLabel}</p>
              </div>

              <div className="flex flex-col gap-2 text-sm text-gray">
                <span className="flex items-center gap-2">
                  <Calendar className="size-4 text-red" aria-hidden />
                  {schedule.days.join(" · ")}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="size-4 text-red" aria-hidden />
                  {schedule.startTime} – {schedule.endTime}
                </span>
              </div>

              <div className="mt-auto flex items-end justify-between border-t border-white/10 pt-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-gray-dim">Mensualidad</p>
                  <p className="font-display text-2xl">${schedule.monthlyPriceUsd}</p>
                </div>
                <p className="text-xs text-gray-dim">Inscripción ${schedule.enrollmentPriceUsd}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
