import Link from "next/link";
import { FileText, Megaphone, Info } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";

const sections = [
  { href: "/admin/contenido/anuncios", label: "Anuncios", description: "Banners y temporada de inscripción.", icon: Megaphone },
  { href: "/admin/contenido/hero", label: "Hero", description: "Título, subtítulo y CTAs de portada.", icon: FileText },
  { href: "/admin/contenido/about", label: "Nosotros", description: "Texto narrativo de la sección About.", icon: Info },
];

export default function AdminContenidoPage() {
  return (
    <>
      <PageHeader title="Contenido" description="CMS de la web pública, conectado a Firestore." />
      <div className="grid gap-4 sm:grid-cols-3">
        {sections.map((s) => (
          <Link key={s.href} href={s.href}>
            <Card className="flex h-full flex-col gap-2 p-5 transition-colors hover:border-red/40">
              <s.icon className="size-5 text-red" aria-hidden />
              <p className="font-semibold text-white">{s.label}</p>
              <p className="text-sm text-gray">{s.description}</p>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
