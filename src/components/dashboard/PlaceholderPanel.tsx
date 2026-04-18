export function PlaceholderPanel({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-white/15 bg-ink-800/30 px-8 py-16 text-center">
      <h1 className="font-display text-2xl font-bold text-white">{title}</h1>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-zinc-500">{subtitle}</p>
      )}
      <p className="mt-6 text-xs uppercase tracking-widest text-zinc-600">
        Coming soon
      </p>
    </div>
  );
}
