export function SectionHeading({
  eyebrow,
  title,
  children,
  className = "max-w-2xl mb-6",
  accent = false,
}) {
  return (
    <div className={className}>
      <span
        className={`text-[11px] font-bold uppercase tracking-[0.18em] ${accent ? "inline-flex items-center gap-2 text-brand-700" : "text-slate-500"}`}
      >
        {accent && <span className="w-5 h-0.5 rounded-full bg-brand-500" />}
        {eyebrow}
      </span>
      <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 mt-2">
        {title}
      </h2>
      {children}
    </div>
  );
}
