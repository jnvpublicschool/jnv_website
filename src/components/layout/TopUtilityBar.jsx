import { MapPin, Hash, Phone, Mail } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { SocialMediaLinks } from '../common/SocialMediaLinks';

export function TopUtilityBar() {
  return (
    <div className="bg-[var(--color-primary)] text-slate-200 text-xs sm:text-[13px] border-b border-white/10">
      <div className="container-jnv min-h-[var(--utility-bar-height)] py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
            <span>{SCHOOL_INFO.location}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Hash className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
            <span>UDISE+ Code: {SCHOOL_INFO.udiseCode}</span>
          </span>
          {SCHOOL_INFO.contact.phone && (
            <a
              href={`tel:${SCHOOL_INFO.contact.phone}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              <span>{SCHOOL_INFO.contact.phone}</span>
            </a>
          )}
          {SCHOOL_INFO.contact.email && (
            <a
              href={`mailto:${SCHOOL_INFO.contact.email}`}
              className="hidden lg:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              <span>{SCHOOL_INFO.contact.email}</span>
            </a>
          )}
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <SocialMediaLinks variant="header" className="hidden sm:flex" />
          <LanguageSwitcher compact />
        </div>
      </div>
    </div>
  );
}

