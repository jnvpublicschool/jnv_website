export function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  inverse = false,
  className = '',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl';
  const labelColor = inverse ? 'text-[var(--color-accent)]' : 'text-[var(--color-secondary)]';
  const titleColor = inverse ? 'text-white' : 'text-[var(--color-primary)]';
  const descColor = inverse ? 'text-slate-200' : 'text-[var(--color-text-secondary)]';

  return (
    <div className={`${alignClass} ${className}`}>
      {label && (
        <p
          className={`text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] mb-3 ${labelColor}`}
        >
          {label}
        </p>
      )}
      <h2
        className={`font-bold leading-[1.12] tracking-[-0.02em] ${titleColor}`}
        style={{ fontSize: 'var(--heading-section)' }}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}

