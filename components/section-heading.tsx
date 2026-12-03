type SectionHeadingProps = {
  number: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  light?: boolean;
};

export function SectionHeading({ number, eyebrow, title, intro, light = false }: SectionHeadingProps) {
  return (
    <div className={`grid gap-6 md:grid-cols-[7rem_1fr] md:gap-10 ${light ? 'text-ivory' : 'text-charcoal'}`}>
      <div className={`eyebrow flex items-start gap-3 pt-1 ${light ? 'text-beige' : 'text-burgundy'}`}>
        <span className="font-mono text-[0.7rem] normal-case tracking-normal">{number}</span>
        <span className={`mt-[0.42rem] h-px w-8 ${light ? 'bg-beige/60' : 'bg-burgundy/60'}`} aria-hidden="true" />
      </div>
      <div>
        {eyebrow && <p className={`eyebrow mb-4 ${light ? 'text-beige' : 'text-muted'}`}>{eyebrow}</p>}
        <h2 className="serif max-w-3xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.045em]">{title}</h2>
        {intro && <p className={`reading-width mt-7 text-base leading-8 md:text-lg ${light ? 'text-ivory/70' : 'text-muted'}`}>{intro}</p>}
      </div>
    </div>
  );
}

export function DetailList({ items, light = false }: { items: readonly (readonly [string, string])[]; light?: boolean }) {
  return (
    <dl className="divide-y divide-border/80">
      {items.map(([label, value]) => (
        <div className="grid gap-1 py-3 sm:grid-cols-[minmax(8rem,0.7fr)_1.4fr] sm:gap-6" key={label}>
          <dt className={`text-xs font-bold uppercase tracking-[0.14em] ${light ? 'text-beige' : 'text-muted'}`}>{label}</dt>
          <dd className={`text-sm leading-6 ${light ? 'text-ivory/90' : 'text-charcoal'}`}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Paragraphs({ paragraphs, className = '' }: { paragraphs: readonly string[]; className?: string }) {
  return (
    <div className={`space-y-5 ${className}`}>
      {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </div>
  );
}
