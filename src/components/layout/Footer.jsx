import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { FOOTER_QUICK_LINKS, FOOTER_PARENT_RESOURCES } from '../../data/navigation';
import { assetUrl } from '../../utils/assetUrl';
import { trackEvent } from '../../utils/analytics';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[var(--color-primary)] text-slate-200 pt-16 pb-8">
      <div className="container-jnv">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Column 01 — School Identity */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={assetUrl('/images/jnv-public-school-charthari-logo.jpeg')}
                alt={`${SCHOOL_INFO.brandName} Logo`}
                width={44}
                height={44}
                loading="lazy"
                decoding="async"
                className="w-11 h-11 rounded-[var(--radius-sm)] object-cover shrink-0 border border-white/20 bg-white"
              />
              <div>
                <p className="text-lg font-bold text-white leading-tight">
                  {SCHOOL_INFO.brandName}
                </p>
                <p className="text-xs text-slate-300">{SCHOOL_INFO.location}</p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              {SCHOOL_INFO.fullName}
            </p>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li>Established: {SCHOOL_INFO.establishedDisplay}</li>
              <li>Recognition Year: {SCHOOL_INFO.recognitionYear}</li>
              <li>UDISE+ Code: {SCHOOL_INFO.udiseCode}</li>
            </ul>
          </div>

          {/* Column 02 — Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-slate-300 hover:text-[var(--color-accent)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 03 — Parent Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Parent Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_PARENT_RESOURCES.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-slate-300 hover:text-[var(--color-accent)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 04 — Contact Information */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span>{SCHOOL_INFO.contact.address}</span>
                  <a
                    href={SCHOOL_INFO.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('directions_click', { location: 'footer' })}
                    className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--color-accent)] hover:underline"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <a
                    href={`tel:${SCHOOL_INFO.contact.phone}`}
                    onClick={() => trackEvent('phone_click', { location: 'footer' })}
                    className="hover:text-[var(--color-accent)] transition-colors"
                  >
                    {SCHOOL_INFO.contact.phone}
                  </a>
                  {SCHOOL_INFO.contact.secondaryPhone && (
                    <a
                      href={`tel:${SCHOOL_INFO.contact.secondaryPhone}`}
                      onClick={() => trackEvent('phone_click', { location: 'footer_secondary' })}
                      className="hover:text-[var(--color-accent)] transition-colors"
                    >
                      {SCHOOL_INFO.contact.secondaryPhone}
                    </a>
                  )}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SCHOOL_INFO.contact.email}`}
                  onClick={() => trackEvent('email_click', { location: 'footer' })}
                  className="hover:text-[var(--color-accent)] transition-colors break-all"
                >
                  {SCHOOL_INFO.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {SCHOOL_INFO.brandName}. All Rights Reserved.
          </p>
          <p>
            {SCHOOL_INFO.philosophy} • {SCHOOL_INFO.location}
          </p>
        </div>
      </div>
    </footer>
  );
}

