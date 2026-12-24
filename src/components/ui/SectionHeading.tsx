interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  as = 'h2',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';
  const Heading = as;

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--cf-lime)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--cf-lime)]" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <Heading className="text-3xl font-bold leading-[1.12] text-[var(--cf-ink)] sm:text-4xl lg:text-5xl">
        {title}
      </Heading>
      {subtitle && (
        <p className="max-w-2xl text-base leading-relaxed text-[var(--cf-ink-muted)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
