export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 max-w-2xl sm:mb-12">
      <div className="text-xs font-medium uppercase tracking-[0.2em] text-brand">{eyebrow}</div>
      <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight min-[380px]:text-3xl sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-3 text-muted-foreground">{description}</p>}
    </div>
  );
}
