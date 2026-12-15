export function FormField({
  id,
  label,
  required = false,
  error,
  children,
  hint,
}) {
  return (
    <div className="flex flex-col gap-1 sm:gap-1.5">
      <label
        htmlFor={id}
        className="text-xs sm:text-sm font-medium text-[var(--color-text-primary)] flex items-center gap-1"
      >
        <span>{label}</span>
        {required && (
          <span className="text-[var(--color-error)]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p className="hidden sm:block text-xs text-[var(--color-text-muted)]">{hint}</p>
      )}
      {error && (
        <p role="alert" className="text-xs font-medium text-[var(--color-error)]">
          {error}
        </p>
      )}
    </div>
  );
}

