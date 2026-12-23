import { useEffect, useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import { MAIN_NAVIGATION } from '../../data/navigation';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { Button } from '../common/Button';
import { SocialMediaLinks } from '../common/SocialMediaLinks';

export function MobileMenu({ isOpen, onClose, onOpenEnquiry }) {
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[var(--z-drawer)] xl:hidden flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="fixed inset-0 bg-slate-900/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-sm h-full bg-[var(--color-surface)] shadow-[var(--shadow-lg)] flex flex-col overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border)]">
          <div>
            <p className="text-base font-bold text-[var(--color-primary)]">
              {SCHOOL_INFO.brandName}
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">
              {SCHOOL_INFO.location} • Est. {SCHOOL_INFO.establishedYear}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="touch-target inline-flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav aria-label="Mobile menu" className="flex-1 px-4 py-4 space-y-1">
          {MAIN_NAVIGATION.map((item, idx) => {
            const hasChildren = Boolean(item.children?.length);
            const isExpanded = expanded === idx;

            return (
              <div key={item.label} className="border-b border-[var(--color-border)]/60 last:border-none">
                {hasChildren ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpanded(isExpanded ? null : idx)}
                      className="w-full touch-target flex items-center justify-between px-3 py-3 text-[15px] font-medium text-[var(--color-text-primary)] cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isExpanded && (
                      <div className="pl-4 pb-2 space-y-1">
                        {item.children.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            onClick={onClose}
                            className="block touch-target px-3 py-2.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="touch-target flex items-center px-3 py-3 text-[15px] font-medium text-[var(--color-text-primary)]"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-5 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Follow Us
            </span>
            <SocialMediaLinks variant="drawer" />
          </div>
          <Button
            variant="outline"
            href="/contact-us"
            onClick={onClose}
            className="w-full"
          >
            Student Portal
          </Button>
          <Button
            variant="primary"
            className="w-full"
            onClick={() => {
              onClose();
              onOpenEnquiry();
            }}
          >
            Admission Enquiry
          </Button>
        </div>
      </div>
    </div>
  );
}

