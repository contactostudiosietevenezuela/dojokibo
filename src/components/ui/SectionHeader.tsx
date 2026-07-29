import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({ eyebrow, title, description, align = "left", className }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-3", align === "center" && "items-center text-center", className)}>
      {eyebrow && (
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-red">
          <span className="h-px w-6 bg-red" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-4xl uppercase leading-[0.95] tracking-tight sm:text-5xl">{title}</h2>
      {description && <p className="max-w-2xl text-base text-gray">{description}</p>}
    </div>
  );
}
