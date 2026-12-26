import { MapPin, Hash, Phone, Mail, MessageCircle } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { SocialMediaLinks } from '../common/SocialMediaLinks';

export function TopUtilityBar() {
  return (
    <div className="bg-[var(--color-primary)] text-slate-200 text-xs sm:text-[13px] border-b border-white/10">
      <div className="container-jnv min-h-[var(--utility-bar-height)] py-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-x-3 sm:gap-x-5 min-w-0">
          <span className="inline-flex items-center gap-1 shrink-0">
            <MapPin className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
            <span>{SCHOOL_INFO.location}</span>
          </span>
          <span className="inline-flex items-center gap-1 shrink-0">
            <Hash className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
            <span className="hidden sm:inline">UDISE+ Code: {SCHOOL_INFO.udiseCode}</span>
            <span className="sm:hidden">{SCHOOL_INFO.udiseCode}</span>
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

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <a
            href={`https://wa.me/91${SCHOOL_INFO.contact.phone}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with J.N.V. Public School on WhatsApp"
            title="WhatsApp"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-sm)] bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-semibold transition-colors shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <SocialMediaLinks variant="header" className="hidden sm:flex" />
          <LanguageSwitcher compact />
        </div>
      </div>
    </div>
  );
}

