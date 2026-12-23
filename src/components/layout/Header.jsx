import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { Navigation } from './Navigation';
import { MobileMenu } from './MobileMenu';
import { Button } from '../common/Button';

export function Header({ onOpenEnquiry }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-[var(--z-header)] w-full bg-[var(--color-surface)]/95 backdrop-blur-md border-b transition-shadow duration-[var(--transition-normal)] ${
          isScrolled
            ? 'border-[var(--color-border)] shadow-[var(--shadow-md)]'
            : 'border-[var(--color-border)]/70'
        }`}
      >
        <div className="container-jnv h-[var(--nav-height)] flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0 shrink-0">
            <img
              src="/images/logo.jpeg"
              alt={`${SCHOOL_INFO.brandName} Logo`}
              style={{ width: 'var(--logo-size)', height: 'var(--logo-size)' }}
              className="rounded-[var(--radius-sm)] object-cover shrink-0 border border-[var(--color-border)] bg-white"
            />
            <div className="leading-tight min-w-0">
              <span className="block text-sm sm:text-base xl:text-lg font-bold text-[var(--color-primary)] tracking-tight whitespace-nowrap">
                {SCHOOL_INFO.brandName}
              </span>
              <span className="block text-[11px] sm:text-xs text-[var(--color-text-muted)] font-medium whitespace-nowrap">
                {SCHOOL_INFO.location} • Est. {SCHOOL_INFO.establishedYear}
              </span>
            </div>
          </Link>

          <Navigation />

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden xl:flex items-center gap-2">
              <Button
                variant="outline"
                href="/contact-us"
                title="Student Portal"
                className="hidden 2xl:inline-flex !min-h-[40px] !px-3.5 !py-1.5 !text-xs xl:!text-sm whitespace-nowrap"
              >
                Student Portal
              </Button>
              <Button
                variant="primary"
                onClick={onOpenEnquiry}
                className="!min-h-[40px] !px-4 !py-1.5 !text-xs xl:!text-sm whitespace-nowrap"
              >
                Admission Enquiry
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="xl:hidden touch-target inline-flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-primary)] hover:bg-[var(--color-bg-tertiary)] cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenEnquiry={onOpenEnquiry}
      />
    </>
  );
}

