import Link from "next/link";
import { MapPin, AtSign, MessageCircle } from "lucide-react";
import { siteConfig, getWhatsappUrl } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-graphite">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 sm:flex-row sm:justify-between">
        <div className="flex flex-col gap-3">
          <span className="font-display text-2xl uppercase tracking-tight">
            Dojo<span className="text-red">Kibō</span> ⛩️
          </span>
          <p className="max-w-xs text-sm text-gray">{siteConfig.tagline}</p>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <span className="font-semibold uppercase tracking-wide text-white">Contacto</span>
          <a
            href={getWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray hover:text-white"
          >
            <MessageCircle className="size-4" /> {siteConfig.whatsappDisplay}
          </a>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray hover:text-white"
          >
            <AtSign className="size-4" /> {siteConfig.instagramHandle}
          </a>
          <span className="flex items-center gap-2 text-gray">
            <MapPin className="size-4" /> {siteConfig.location} · {siteConfig.locationReference}
          </span>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <span className="font-semibold uppercase tracking-wide text-white">Enlaces</span>
          <Link href="/inscripcion" className="text-gray hover:text-white">
            Inscripción
          </Link>
          <Link href="/consulta" className="text-gray hover:text-white">
            Consultar estado
          </Link>
        </div>
      </div>

      <div className="border-t border-white/5 px-6 py-4 text-center text-xs text-gray-dim">
        © {new Date().getFullYear()} DojoKibō. Todos los derechos reservados.
      </div>
    </footer>
  );
}
