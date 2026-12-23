import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { MAIN_NAVIGATION } from '../../data/navigation';

export function Navigation() {
  const [openIndex, setOpenIndex] = useState(null);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpenIndex(null);
    };
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav ref={navRef} aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
      {MAIN_NAVIGATION.map((item, idx) => {
        const hasChildren = Boolean(item.children?.length);
        const isOpen = openIndex === idx;
        const isActive =
          item.href === '/'
            ? location.pathname === '/'
            : !item.href.startsWith('/#') && location.pathname.startsWith(item.href);

        return (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => hasChildren && setOpenIndex(idx)}
            onMouseLeave={() => hasChildren && setOpenIndex(null)}
          >
            {hasChildren ? (
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className={`whitespace-nowrap inline-flex items-center gap-1 px-2 2xl:px-2.5 py-1.5 text-[13px] 2xl:text-[14px] font-medium rounded-[var(--radius-sm)] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--color-secondary)] font-semibold bg-[var(--color-secondary-soft)]'
                    : 'text-[var(--color-text-primary)] hover:text-[var(--color-secondary)]'
                }`}
              >
                <span>{item.label}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            ) : (
              <Link
                to={item.href}
                className={`whitespace-nowrap inline-flex items-center px-2 2xl:px-2.5 py-1.5 text-[13px] 2xl:text-[14px] font-medium rounded-[var(--radius-sm)] transition-colors ${
                  isActive
                    ? 'text-[var(--color-secondary)] font-semibold bg-[var(--color-secondary-soft)]'
                    : 'text-[var(--color-text-primary)] hover:text-[var(--color-secondary)]'
                }`}
              >
                {item.label}
              </Link>
            )}

            {hasChildren && isOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full pt-2 z-[var(--z-dropdown)] w-[440px]"
              >
                <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-lg)] p-3 grid grid-cols-2 gap-1.5">
                  {item.children.map((sub) => (
                    <Link
                      key={sub.label}
                      to={sub.href}
                      role="menuitem"
                      onClick={() => setOpenIndex(null)}
                      className="block p-3 rounded-[var(--radius-sm)] hover:bg-[var(--color-bg-secondary)] transition-colors group"
                    >
                      <span className="block text-sm font-semibold text-[var(--color-primary)] group-hover:text-[var(--color-secondary)]">
                        {sub.label}
                      </span>
                      {sub.description && (
                        <span className="mt-0.5 block text-xs text-[var(--color-text-muted)] leading-snug">
                          {sub.description}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

