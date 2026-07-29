export function PageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-6 flex flex-col gap-1">
      <h1 className="font-display text-2xl uppercase tracking-wide">{title}</h1>
      {description && <p className="text-sm text-gray">{description}</p>}
    </div>
  );
}
