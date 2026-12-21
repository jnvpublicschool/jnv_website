import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { FOOTER_QUICK_LINKS, FOOTER_PARENT_RESOURCES } from '../../data/navigation';
import { SocialMediaLinks } from '../common/SocialMediaLinks';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[var(--color-primary)] text-slate-200 pt-16 pb-8">
      <div className="container-jnv">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Column 01 — School Identity */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4 group">
              <img
                src="/images/logo.jpeg"
                alt={`${SCHOOL_INFO.brandName} Logo`}
                className="w-11 h-11 rounded-[var(--radius-sm)] object-cover shrink-0 border border-white/20 bg-white"
              />
              <div>
                <p className="text-lg font-bold text-white leading-tight group-hover:text-[var(--color-accent)] transition-colors">
                  {SCHOOL_INFO.brandName}
                </p>
                <p className="text-xs text-slate-300">{SCHOOL_INFO.location}</p>
              </div>
            </Link>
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
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-[var(--color-accent)] transition-colors"
                  >
                    {link.label}
                  </a>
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
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-[var(--color-accent)] transition-colors"
                  >
                    {link.label}
                  </a>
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
                <span>{SCHOOL_INFO.contact.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <a
                    href={`tel:${SCHOOL_INFO.contact.phone}`}
                    className="hover:text-[var(--color-accent)] transition-colors"
                  >
                    {SCHOOL_INFO.contact.phone}
                  </a>
                  {SCHOOL_INFO.contact.secondaryPhone && (
                    <a
                      href={`tel:${SCHOOL_INFO.contact.secondaryPhone}`}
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
                  className="hover:text-[var(--color-accent)] transition-colors break-all"
                >
                  {SCHOOL_INFO.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
                Follow Us
              </p>
              <SocialMediaLinks variant="footer" />
            </div>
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

