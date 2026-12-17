import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { Navigation } from './Navigation';
import { MobileMenu } from './MobileMenu';
import { Button } from '../common/Button';
import { assetUrl } from '../../utils/assetUrl';
import { trackEvent } from '../../utils/analytics';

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
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <img
              src={assetUrl('/images/jnv-public-school-charthari-logo.jpeg')}
              alt={`${SCHOOL_INFO.brandName} Logo`}
              width={48}
              height={48}
              decoding="sync"
              style={{ width: 'var(--logo-size)', height: 'var(--logo-size)' }}
              className="rounded-[var(--radius-sm)] object-cover shrink-0 border border-[var(--color-border)] bg-white"
            />
            <div className="leading-tight min-w-0">
              <span className="block text-sm sm:text-lg font-bold text-[var(--color-primary)] tracking-tight truncate">
                {SCHOOL_INFO.brandName}
              </span>
              <span className="block text-[11px] sm:text-xs text-[var(--color-text-muted)] font-medium truncate">
                {SCHOOL_INFO.location} • Est. {SCHOOL_INFO.establishedYear}
              </span>
            </div>
          </Link>

          <Navigation />

          <div className="flex items-center gap-3 shrink-0">
            <Button
              variant="primary"
              onClick={() => {
                trackEvent('admission_enquiry_open', { source: 'header' });
                onOpenEnquiry();
              }}
              className="hidden md:inline-flex"
            >
              Admission Enquiry
            </Button>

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

