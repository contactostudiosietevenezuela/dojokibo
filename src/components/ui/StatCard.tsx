import { cn } from "@/lib/utils";

interface StatCardProps {
  value: string;
  label: string;
  className?: string;
}

export function StatCard({ value, label, className }: StatCardProps) {
  return (
    <div className={cn("flex flex-col gap-1 border-l-2 border-red pl-4", className)}>
      <span className="font-display text-5xl leading-none text-white sm:text-6xl">{value}</span>
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gray">{label}</span>
    </div>
  );
}
