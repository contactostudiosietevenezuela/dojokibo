import { SectionHeader } from "@/components/ui/SectionHeader";

const fallbackParagraphs = [
  "DojoKibō nació de una idea simple: el Karate no es solo una técnica de combate, es una estructura para formar carácter. Cada clase está pensada para que el alumno avance con disciplina real, no con promesas vacías.",
  "Bajo la guía de instructores homologados por la FVKD, entrenamos niños, jóvenes y adultos con el mismo estándar de exigencia técnica que usamos para preparar a nuestros atletas de competencia.",
  "No competimos contra nadie más que contra la versión de ayer de cada alumno. Esa es la filosofía que sostiene cada cinturón entregado en este dojo.",
];

interface AboutProps {
  title?: string;
  paragraphs?: string[];
}

export function About({ title = "Un dojo, una disciplina.", paragraphs = fallbackParagraphs }: AboutProps) {
  return (
    <section id="nosotros" className="border-b border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:grid-cols-2 sm:gap-16">
        <SectionHeader eyebrow="Nosotros" title={title} className="sm:sticky sm:top-24 sm:self-start" />

        <div className="flex flex-col gap-5 text-base leading-relaxed text-gray">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
