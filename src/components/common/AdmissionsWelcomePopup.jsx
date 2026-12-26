import { useEffect, useRef, useState } from 'react';
import { GraduationCap, PhoneCall, ArrowRight, X } from 'lucide-react';

const STORAGE_COUNT_KEY = 'jnv_welcome_popup_refresh_count';
const STORAGE_SEEN_KEY = 'jnv_welcome_popup_seen';
const SHOW_EVERY_REFRESHES = 6; // Skip 5 refreshes, show on 6th

export function AdmissionsWelcomePopup() {
  const [visible, setVisible] = useState(false);
  const drawerOpenRef = useRef(false);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const onDrawerState = (e) => {
      drawerOpenRef.current = Boolean(e?.detail?.open);
    };
    window.addEventListener('jnv:admission-drawer-state', onDrawerState);
    return () => window.removeEventListener('jnv:admission-drawer-state', onDrawerState);
  }, []);

  useEffect(() => {
    let shouldShow = true;
    try {
      const hasSeen = localStorage.getItem(STORAGE_SEEN_KEY) === '1';
      if (hasSeen) {
        const nextCount = Number(localStorage.getItem(STORAGE_COUNT_KEY) || 0) + 1;
        if (nextCount < SHOW_EVERY_REFRESHES) {
          localStorage.setItem(STORAGE_COUNT_KEY, String(nextCount));
          shouldShow = false;
        } else {
          localStorage.setItem(STORAGE_COUNT_KEY, '0');
          shouldShow = true;
        }
      }
    } catch {
      // Ignore storage errors
    }

    if (!shouldShow) return;

    const timer = setTimeout(() => {
      const activeTag = document.activeElement?.tagName;
      const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';
      if (drawerOpenRef.current || isTyping) return;
      setVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);
    setTimeout(() => closeBtnRef.current?.focus(), 60);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible]);

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_SEEN_KEY, '1');
      localStorage.setItem(STORAGE_COUNT_KEY, '0');
    } catch {
      // Ignore storage errors
    }
  };

  const handleRequestCallback = () => {
    dismiss();
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('jnv:open-admission-drawer'));
    }, 180);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-popup-heading"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#031052]/65 backdrop-blur-sm animate-[jnvFadeIn_250ms_ease-out]"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <style>{`
        @keyframes jnvFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes jnvModalPop {
          from { opacity: 0; transform: translateY(14px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes jnvPlaneFloat {
          0%, 100% { transform: translate(0, 0) rotate(-4deg); }
          50% { transform: translate(4px, -7px) rotate(0deg); }
        }
        @keyframes jnvSparkle {
          0%, 100% { opacity: 0.45; transform: scale(0.92); }
          50% { opacity: 1; transform: scale(1.12); }
        }
        @keyframes jnvDashFlow {
          from { stroke-dashoffset: 36; }
          to { stroke-dashoffset: 0; }
        }
        .jnv-modal-pop { animation: jnvModalPop 320ms cubic-bezier(0.22, 0.8, 0.22, 1) forwards; }
        .jnv-plane-float { animation: jnvPlaneFloat 3.6s ease-in-out infinite; }
        .jnv-sparkle { animation: jnvSparkle 2.4s ease-in-out infinite; transform-origin: center; }
        .jnv-dash-flow { animation: jnvDashFlow 2.2s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .jnv-modal-pop, .jnv-plane-float, .jnv-sparkle, .jnv-dash-flow { animation: none; }
        }
      `}</style>

      <div className="jnv-modal-pop relative w-[calc(100%-32px)] sm:w-full max-w-[920px] max-h-[90dvh] overflow-y-auto bg-white rounded-2xl sm:rounded-3xl shadow-[0_24px_64px_rgba(3,16,82,0.32)] grid grid-cols-1 md:grid-cols-[42%_58%]">
        {/* Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={dismiss}
          aria-label="Close welcome popup"
          className="absolute top-3 right-3 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-[#f0f3ff] text-[#031052] shadow-md inline-flex items-center justify-center cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Left 3D Paper-Cut Educational Illustration */}
        <div
          className="relative h-[155px] sm:h-[180px] md:h-auto min-h-[155px] overflow-hidden flex items-center justify-center bg-[#edf2ff]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(6,28,147,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,28,147,0.06) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 360 320"
            className="w-full h-full max-w-[360px] max-h-[320px] object-contain"
          >
            <defs>
              <filter id="jnvPaperShadow" x="-15%" y="-15%" width="140%" height="140%">
                <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#061C93" floodOpacity="0.16" />
              </filter>
              <linearGradient id="jnvSunGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FDBA74" />
                <stop offset="100%" stopColor="#F7841E" />
              </linearGradient>
              <linearGradient id="jnvBookLeft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E6ECFA" />
              </linearGradient>
              <linearGradient id="jnvBookRight" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F4F7FE" />
                <stop offset="100%" stopColor="#D6E0F5" />
              </linearGradient>
            </defs>

            {/* Sun & Clouds */}
            <circle cx="272" cy="76" r="34" fill="url(#jnvSunGrad)" opacity="0.92" filter="url(#jnvPaperShadow)" />
            <g fill="#FFFFFF" filter="url(#jnvPaperShadow)">
              <path d="M46 112 C46 98 58 90 72 92 C78 78 96 76 106 88 C118 86 128 96 128 108 C128 118 118 122 108 122 H60 C52 122 46 118 46 112 Z" />
              <path d="M214 148 C214 136 226 128 238 130 C244 118 260 116 268 126 C278 124 286 134 286 144 C286 152 278 156 268 156 H226 C218 156 214 152 214 148 Z" opacity="0.95" />
            </g>

            {/* Animated Dotted Flight Path */}
            <path
              d="M178 214 C168 168 196 142 228 128 C252 118 262 106 270 94"
              fill="none"
              stroke="#F7841E"
              strokeWidth="3"
              strokeDasharray="6 6"
              strokeLinecap="round"
              className="jnv-dash-flow"
            />

            {/* Floating Orange Origami Paper Airplane */}
            <g className="jnv-plane-float" filter="url(#jnvPaperShadow)">
              <polygon points="246,108 310,66 264,128" fill="#F7841E" />
              <polygon points="264,128 310,66 278,120" fill="#DC6E0D" />
              <polygon points="246,108 264,128 268,112" fill="#FDBA74" />
            </g>

            {/* Layered 3D Paper-Cut Open Book */}
            <g filter="url(#jnvPaperShadow)">
              {/* Blue hardcover */}
              <path d="M62 246 L180 264 L298 246 L298 230 L180 248 L62 230 Z" fill="#061C93" />
              {/* Lower stacked pages */}
              <path d="M74 234 L180 250 L286 234 L286 222 L180 238 L74 222 Z" fill="#DCE4F7" />
              {/* Left open page */}
              <path d="M78 220 C112 198 148 198 180 226 L180 242 C148 214 112 214 78 234 Z" fill="url(#jnvBookLeft)" />
              {/* Right open page */}
              <path d="M282 220 C248 198 212 198 180 226 L180 242 C212 214 248 214 282 234 Z" fill="url(#jnvBookRight)" />
              {/* Subtle page text lines */}
              <g stroke="#061C93" strokeOpacity="0.18" strokeWidth="2.2" strokeLinecap="round">
                <path d="M100 218 C122 208 144 210 162 222" fill="none" />
                <path d="M100 226 C122 216 144 218 162 230" fill="none" />
                <path d="M260 218 C238 208 216 210 198 222" fill="none" />
                <path d="M260 226 C238 216 216 218 198 230" fill="none" />
              </g>
            </g>

            {/* Twinkling Sparkles */}
            <g fill="#F7841E">
              <path className="jnv-sparkle" d="M148 64 L152 74 L162 78 L152 82 L148 92 L144 82 L134 78 L144 74 Z" />
              <path className="jnv-sparkle" style={{ animationDelay: '0.8s' }} d="M98 156 L101 163 L108 166 L101 169 L98 176 L95 169 L88 166 L95 163 Z" />
              <circle cx="294" cy="196" r="4" fill="#061C93" opacity="0.45" className="jnv-sparkle" style={{ animationDelay: '1.2s' }} />
            </g>
          </svg>
        </div>

        {/* Right Content Section */}
        <div className="p-5 sm:p-7 md:p-10 flex flex-col justify-center text-left">
          <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#061C93]">
            <GraduationCap className="w-4 h-4 text-[#F7841E]" aria-hidden="true" />
            <span>ADMISSIONS OPEN</span>
          </p>

          <h2
            id="welcome-popup-heading"
            className="mt-2.5 text-[24px] sm:text-[28px] md:text-[34px] font-bold leading-[1.15] tracking-tight text-[#031052]"
          >
            Welcome to
            <br />
            J.N.V. Public{' '}
            <span className="relative inline-block">
              School
              <svg
                viewBox="0 0 180 14"
                preserveAspectRatio="none"
                className="absolute left-0 -bottom-1 w-full h-3 fill-none"
                aria-hidden="true"
              >
                <path
                  d="M3 10C48 3 122 2 177 8"
                  stroke="#F7841E"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-4 text-[14px] sm:text-[15px] leading-relaxed text-[#475467]">
            Questions about fees, documents or how to apply? Our admissions team can call you back.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={handleRequestCallback}
              className="w-full sm:w-auto min-h-[46px] px-6 rounded-xl bg-[#061C93] hover:bg-[#041569] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-[0_6px_18px_rgba(6,28,147,0.25)] cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4 text-[#F7841E] shrink-0" aria-hidden="true" />
              <span>Request a Callback</span>
            </button>

            <button
              type="button"
              onClick={dismiss}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#061C93] hover:text-[#F7841E] cursor-pointer transition-colors whitespace-nowrap"
            >
              <span>Explore the School</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

