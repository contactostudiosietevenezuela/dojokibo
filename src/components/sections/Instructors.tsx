import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import type { Instructor } from "@/types/content";

export function Instructors({ instructors }: { instructors: Instructor[] }) {
  return (
    <section id="senseis" className="border-b border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20">
        <SectionHeader eyebrow="Cuerpo docente" title="Senseis." />

        <div className="grid gap-6 sm:grid-cols-3">
          {instructors.map((instructor) => (
            <Card key={instructor.id} className="flex flex-col gap-3 p-6">
              {instructor.imageUrl ? (
                <div className="relative size-16 overflow-hidden rounded-full border border-white/10">
                  <Image src={instructor.imageUrl} alt={instructor.name} fill className="object-cover" />
                </div>
              ) : (
                <div className="flex size-16 items-center justify-center rounded-full border border-white/10 bg-white/5 font-display text-2xl">
                  {instructor.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
              )}
              <div>
                <h3 className="font-display text-xl uppercase tracking-wide">{instructor.name}</h3>
                <p className="text-sm text-gray">{instructor.role}</p>
              </div>
              <div className="flex flex-wrap gap-x-3 text-[11px] font-semibold uppercase tracking-wide text-red">
                {instructor.rank && <span>{instructor.rank}</span>}
                {instructor.certification && <span className="text-gray-dim">{instructor.certification}</span>}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
