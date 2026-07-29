import { AlertTriangle, Inbox, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function LoadingState({ label = "Cargando…", className }: { label?: string; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3 py-16 text-gray", className)}>
      <Loader2 className="size-6 animate-spin" aria-hidden />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3 rounded-md border border-dashed border-border py-16 text-center", className)}>
      <Inbox className="size-6 text-gray-dim" aria-hidden />
      <h3 className="font-display text-lg uppercase tracking-wide">{title}</h3>
      {description && <p className="max-w-sm text-sm text-gray">{description}</p>}
      {action}
    </div>
  );
}

export function ErrorState({
  title = "Algo no salió bien",
  description,
  action,
  className,
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3 rounded-md border border-danger/30 bg-danger/5 py-16 text-center", className)}>
      <AlertTriangle className="size-6 text-danger" aria-hidden />
      <h3 className="font-display text-lg uppercase tracking-wide">{title}</h3>
      {description && <p className="max-w-sm text-sm text-gray">{description}</p>}
      {action}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-sm bg-white/10", className)} />;
}
