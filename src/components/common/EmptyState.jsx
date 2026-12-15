import { Info } from 'lucide-react';

export function EmptyState({ title, description, icon: Icon = Info, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center px-6 py-12 rounded-[var(--radius-md)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)] ${className}`}
    >
      <div className="w-12 h-12 rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center mb-4">
        <Icon className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-[var(--color-primary)]">{title}</h3>
      {description && (
        <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)] max-w-md">
          {description}
        </p>
      )}
    </div>
  );
}

