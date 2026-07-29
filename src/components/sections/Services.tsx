import Image from "next/image";
import { Check } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";

export interface ServiceCardData {
  id: string;
  name: string;
  description: string;
  ageLabel?: string;
  level?: string;
  features?: string[];
  imageUrl?: string;
}

export function Services({ services }: { services: ServiceCardData[] }) {
  return (
    <section id="disciplinas" className="border-b border-white/10 bg-graphite">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20">
        <SectionHeader eyebrow="Disciplinas" title="Cada nivel, un propósito." align="center" className="mx-auto" />

        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((service, i) => (
            <Card
              key={service.id}
              className="group relative overflow-hidden p-6 transition-colors hover:border-red/40"
            >
              {service.imageUrl ? (
                <div className="absolute inset-0 -z-0">
                  <Image
                    src={service.imageUrl}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover opacity-20 transition-opacity group-hover:opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-surface/40" />
                </div>
              ) : (
                <span className="absolute -right-3 -top-6 font-display text-8xl text-white/5 transition-colors group-hover:text-red/10">
                  {String(i + 1).padStart(2, "0")}
                </span>
              )}
              <div className="relative flex flex-col gap-3">
                <h3 className="font-display text-2xl uppercase tracking-wide">{service.name}</h3>
                <p className="text-sm text-gray">{service.description}</p>
                {(service.ageLabel || service.level) && (
                  <div className="flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-wide text-gray-dim">
                    {service.ageLabel && <span>{service.ageLabel}</span>}
                    {service.ageLabel && service.level && <span>·</span>}
                    {service.level && <span>{service.level}</span>}
                  </div>
                )}
                {service.features && service.features.length > 0 && (
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-gray">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-red" aria-hidden />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
