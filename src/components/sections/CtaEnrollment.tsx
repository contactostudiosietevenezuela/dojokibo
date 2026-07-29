import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { getWhatsappUrl } from "@/config/site";

export function CtaEnrollment() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-black">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_50%,rgba(220,38,38,0.15),transparent_60%)]" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-24 text-center">
        <h2 className="max-w-2xl font-display text-5xl uppercase leading-[0.95] tracking-tight sm:text-6xl">
          Tu primer paso empieza en el tatami.
        </h2>
        <p className="max-w-lg text-gray">
          Cupos abiertos para la temporada actual. Reserva tu lugar antes de que se cierre el grupo.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/inscripcion">
            <Button size="lg">Inscribirme</Button>
          </Link>
          <a href={getWhatsappUrl("Hola, quiero información sobre DojoKibō")} target="_blank" rel="noopener noreferrer">
            <Button size="lg" variant="outline">
              Hablar por WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
