import { forwardRef } from 'react';
import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-[var(--color-primary)] text-[var(--color-text-inverse)] hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)] shadow-[var(--shadow-sm)]',
  secondary:
    'bg-[var(--color-secondary)] text-[var(--color-text-inverse)] hover:bg-[var(--color-secondary-hover)] shadow-[var(--shadow-sm)]',
  accent:
    'bg-[var(--color-accent)] text-[#0f172a] hover:bg-[var(--color-accent-hover)] font-semibold shadow-[var(--shadow-sm)]',
  outline:
    'border border-[var(--color-primary)] text-[var(--color-primary)] bg-transparent hover:bg-[var(--color-primary-soft)]',
  'outline-inverse':
    'border border-white/70 text-white bg-white/10 hover:bg-white/20',
  ghost:
    'text-[var(--color-primary)] bg-transparent hover:bg-[var(--color-primary-soft)]',
};

export const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    href,
    className = '',
    type = 'button',
    ...props
  },
  ref
) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 min-h-[var(--button-height)] px-[var(--button-padding-x)] py-2.5 rounded-[var(--radius-sm)] text-[length:var(--font-button)] font-medium tracking-tight transition-all duration-[var(--transition-fast)] ease-[var(--transition-easing)] cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed';
  const variantClasses = VARIANTS[variant] || VARIANTS.primary;
  const combined = `${baseClasses} ${variantClasses} ${className}`;

  if (href) {
    if (href.startsWith('/')) {
      return (
        <Link ref={ref} to={href} className={combined} {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a ref={ref} href={href} className={combined} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button ref={ref} type={type} className={combined} {...props}>
      {children}
    </button>
  );
});

