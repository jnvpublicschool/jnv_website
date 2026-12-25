import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  X,
  ChevronDown,
  Home,
  Info,
  BookOpen,
  Users,
  FileText,
  Building2,
  Sparkles,
  Images,
  PhoneCall,
  Phone,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { MAIN_NAVIGATION } from '../../data/navigation';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { SocialMediaLinks } from '../common/SocialMediaLinks';
import { useAdaptiveMotion } from '../../hooks/useAdaptiveMotion';

const NAV_ICONS = {
  Home,
  'About Us': Info,
  Academics: BookOpen,
  Faculty: Users,
  Admissions: FileText,
  Facilities: Building2,
  'School Life': Sparkles,
  Gallery: Images,
  'Contact Us': PhoneCall,
};

export function MobileMenu({ isOpen, onClose, onOpenEnquiry }) {
  const location = useLocation();
  const { shouldReduceMotion } = useAdaptiveMotion();
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const activeParent = MAIN_NAVIGATION.findIndex(
      (item) =>
        item.children?.length &&
        (location.pathname.startsWith(item.href) ||
          item.children.some((c) => location.pathname === c.href))
    );
    if (activeParent !== -1) setExpanded(activeParent);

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
  }, [isOpen, onClose, location.pathname]);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SCHOOL_INFO.contact.address
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[var(--z-drawer)] xl:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Blurred Dark Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.25 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[#031052]/55 backdrop-blur-sm"
          />

          {/* Slide-In Drawer */}
          <motion.div
            initial={shouldReduceMotion ? { x: 0 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative w-[90vw] max-w-[400px] h-[100dvh] bg-white rounded-none shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Creative Gradient Header */}
            <div className="relative bg-gradient-to-br from-[#051675] to-[#031052] px-5 pt-8 pb-4 text-white shrink-0 overflow-hidden">
              <div
                className="absolute -right-8 -top-8 w-28 h-28 rounded-none bg-white/5 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between gap-3">
                <Link to="/" onClick={onClose} className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-none bg-white p-1 shrink-0 shadow-sm flex items-center justify-center">
                    <img
                      src="/images/favicon.jpg"
                      alt={SCHOOL_INFO.brandName}
                      style={{ width: '100%', height: '100%' }}
                      className="w-full h-full object-contain rounded-none"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-bold text-white leading-tight truncate">
                      {SCHOOL_INFO.brandName}
                    </p>
                    <p className="text-[11px] text-slate-200 truncate">
                      {SCHOOL_INFO.location} • Est. {SCHOOL_INFO.establishedYear}
                    </p>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 rounded-none bg-white/10 hover:bg-white/20 text-white border border-white/15 inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {/* Thin Orange Accent Bar */}
              <div className="mt-4 h-[2px] w-16 rounded-none bg-[#F7841E]" aria-hidden="true" />
            </div>

            {/* Scrollable Navigation Items */}
            <nav
              aria-label="Mobile menu"
              className="flex-1 overflow-y-auto px-3 py-3 space-y-1 bg-white"
            >
              {MAIN_NAVIGATION.map((item, idx) => {
                const Icon = NAV_ICONS[item.label] || BookOpen;
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = expanded === idx;
                const isActive =
                  item.href === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.href);

                return (
                  <div key={item.label} className="rounded-none overflow-hidden">
                    {hasChildren ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => setExpanded(isExpanded ? null : idx)}
                          className={`relative w-full min-h-[46px] flex items-center justify-between px-3 py-2.5 rounded-none text-sm font-medium transition-colors cursor-pointer ${
                            isActive || isExpanded
                              ? 'bg-[#F0F3FF] text-[#051675]'
                              : 'text-[#101828] hover:bg-[#F0F3FF]/60'
                          }`}
                        >
                          {isActive && (
                            <span
                              className="absolute left-0 top-2 bottom-2 w-1 rounded-none bg-[#F7841E]"
                              aria-hidden="true"
                            />
                          )}
                          <span className="flex items-center gap-3">
                            <span
                              className={`w-8 h-8 rounded-none inline-flex items-center justify-center shrink-0 ${
                                isActive || isExpanded
                                  ? 'bg-[#051675] text-white'
                                  : 'bg-[#F0F3FF] text-[#051675]'
                              }`}
                            >
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <span>{item.label}</span>
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#475467] transition-transform duration-200 ${
                              isExpanded ? 'rotate-180 text-[#F7841E]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isExpanded && (
                          <div className="mt-1 ml-7 pl-4 border-l-2 border-[#E7ECFF] space-y-0.5 pb-1.5">
                            {item.children.map((sub) => (
                              <Link
                                key={sub.label}
                                to={sub.href}
                                onClick={onClose}
                                className="flex items-center gap-2 min-h-[40px] px-2.5 py-2 rounded-none text-[13px] text-[#475467] hover:text-[#051675] hover:bg-[#F0F3FF]/70 transition-colors"
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-none bg-[#F7841E]/70 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{sub.label}</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        to={item.href}
                        onClick={onClose}
                        className={`relative w-full min-h-[46px] flex items-center gap-3 px-3 py-2.5 rounded-none text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#F0F3FF] text-[#051675] font-semibold'
                            : 'text-[#101828] hover:bg-[#F0F3FF]/60'
                        }`}
                      >
                        {isActive && (
                          <span
                            className="absolute left-0 top-2 bottom-2 w-1 rounded-none bg-[#F7841E]"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`w-8 h-8 rounded-none inline-flex items-center justify-center shrink-0 ${
                            isActive
                              ? 'bg-[#051675] text-white'
                              : 'bg-[#F0F3FF] text-[#051675]'
                          }`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span>{item.label}</span>
                      </Link>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Sticky Bottom Action Area */}
            <div className="shrink-0 p-4 border-t border-[#E7ECFF] bg-[#F0F3FF]/70 space-y-3 pb-[max(16px,env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenEnquiry();
                }}
                className="w-full min-h-[46px] px-4 py-2.5 rounded-none bg-[#F7841E] hover:bg-[#dc6e0d] text-[#031052] font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${SCHOOL_INFO.contact.phone}`}
                  className="min-h-[40px] px-3 py-2 rounded-none bg-white border border-[#D9E1F2] text-xs font-semibold text-[#051675] hover:bg-[#E7ECFF] inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F7841E]" aria-hidden="true" />
                  <span>Call</span>
                </a>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-3 py-2 rounded-none bg-white border border-[#D9E1F2] text-xs font-semibold text-[#051675] hover:bg-[#E7ECFF] inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#F7841E]" aria-hidden="true" />
                  <span>Directions</span>
                </a>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#475467]">
                  Follow Us
                </span>
                <SocialMediaLinks variant="drawer" />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
