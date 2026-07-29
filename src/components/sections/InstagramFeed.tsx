import Image from "next/image";
import { AtSign } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { getRecentInstagramPosts } from "@/services/instagram.service";

export async function InstagramFeed() {
  const result = await getRecentInstagramPosts();

  return (
    <section className="border-b border-white/10 bg-graphite">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20">
        <div className="flex flex-col items-center gap-4 text-center">
          <SectionHeader eyebrow="Instagram" title={siteConfig.instagramHandle} align="center" />
          <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm">
              <AtSign className="size-4" /> Seguir en Instagram
            </Button>
          </a>
        </div>

        {result.status === "success" && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {result.posts.map((post) => (
              <a
                key={post.id}
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-square overflow-hidden rounded-sm bg-surface"
              >
                <Image src={post.mediaUrl} alt={post.caption ?? "Publicación de Instagram"} fill className="object-cover" />
              </a>
            ))}
          </div>
        )}

        {result.status === "empty" && (
          <p className="text-center text-sm text-gray-dim">
            Muy pronto verás aquí nuestras últimas publicaciones.
          </p>
        )}

        {result.status === "error" && (
          <p className="text-center text-sm text-gray-dim">Instagram no está disponible en este momento.</p>
        )}
      </div>
    </section>
  );
}
