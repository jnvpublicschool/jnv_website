import { SCHOOL_INFO } from '../../data/schoolInfo';

const BRAND_ICONS = {
  instagram: {
    hoverClass: 'hover:text-[#E4405F]',
    footerHoverClass: 'hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F]',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  facebook: {
    hoverClass: 'hover:text-[#1877F2]',
    footerHoverClass: 'hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  youtube: {
    hoverClass: 'hover:text-[#FF0000]',
    footerHoverClass: 'hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
};

export function SocialMediaLinks({ variant = 'header', className = '' }) {
  const links = SCHOOL_INFO.contact.socialLinks || [];
  if (!links.length) return null;

  return (
    <div className={`flex items-center gap-2.5 ${className}`} aria-label="Social Media Links">
      {links.map((item) => {
        const brand = BRAND_ICONS[item.id];
        if (!brand) return null;

        if (variant === 'footer' || variant === 'drawer') {
          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow J.N.V. Public School on ${item.name}`}
              title={item.name}
              className={`w-10 h-10 rounded-[var(--radius-sm)] inline-flex items-center justify-center transition-all duration-200 ${
                variant === 'footer'
                  ? `bg-white/10 text-slate-200 border border-white/15 ${brand.footerHoverClass}`
                  : `bg-[var(--color-bg-tertiary)] text-[var(--color-primary)] border border-[var(--color-border)] ${brand.footerHoverClass}`
              }`}
            >
              <span className="w-5 h-5">{brand.svg}</span>
            </a>
          );
        }

        return (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow J.N.V. Public School on ${item.name}`}
            title={item.name}
            className={`inline-flex items-center justify-center p-1 text-slate-200 transition-colors duration-200 ${brand.hoverClass}`}
          >
            <span className="w-[17px] h-[17px]">{brand.svg}</span>
          </a>
        );
      })}
    </div>
  );
}

