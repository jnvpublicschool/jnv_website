import { useEffect, useRef, useState } from 'react';
import {
  GraduationCap,
  ChevronUp,
  User,
  Users,
  PhoneCall,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';

const INITIAL = { student: '', mobile: '', guardian: '', website: '' };

const INPUT_CLASS =
  'w-full min-w-0 bg-white border-0 outline-none ring-0 shadow-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 text-[16px] sm:text-sm font-normal text-[#101828] placeholder:text-[#98a2b3] [&:-webkit-autofill]:shadow-[inset_0_0_0px_1000px_#ffffff] [&:-webkit-autofill]:[-webkit-text-fill-color:#101828]';

const WRAPPER_CLASS =
  'admission-input-wrapper mt-1.5 flex items-center gap-2.5 h-12 px-3 rounded-xl border border-[#cfd8ea] bg-white shadow-[0_1px_2px_rgba(6,28,147,0.04)] transition-all duration-200';

export function AdmissionDrawer() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [dims, setDims] = useState({ width: 1200, tabWidth: 204 });
  const autoCloseRef = useRef(null);
  const barRef = useRef(null);
  const tabRef = useRef(null);
  const studentInputRef = useRef(null);

  useEffect(() => {
    const handleOpenRequest = () => {
      setOpen(true);
      setTimeout(() => {
        studentInputRef.current?.focus();
      }, 360);
    };
    window.addEventListener('jnv:open-admission-drawer', handleOpenRequest);
    return () => window.removeEventListener('jnv:open-admission-drawer', handleOpenRequest);
  }, []);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('jnv:admission-drawer-state', { detail: { open } }));
  }, [open]);

  useEffect(() => {
    const updateDims = () => {
      const width = barRef.current?.clientWidth || window.innerWidth || 1200;
      const tabWidth = tabRef.current?.offsetWidth || 204;
      setDims((prev) =>
        prev.width === width && prev.tabWidth === tabWidth ? prev : { width, tabWidth }
      );
    };
    updateDims();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateDims) : null;
    if (ro && barRef.current) ro.observe(barRef.current);
    if (ro && tabRef.current) ro.observe(tabRef.current);
    window.addEventListener('resize', updateDims);
    window.addEventListener('orientationchange', updateDims);
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateDims).catch(() => {});
    }
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateDims);
      window.removeEventListener('orientationchange', updateDims);
    };
  }, []);

  const W = Math.max(320, dims.width);
  const halfTab = Math.min(W / 2 - 20, Math.max(88, dims.tabWidth / 2 + 8));
  const cx = W / 2;
  const xL = Math.round(cx - halfTab);
  const xR = Math.round(cx + halfTab);
  const shoulder = 18;
  const fillPath = `M0 54 H${xL - shoulder} C${xL - 6} 54 ${xL - 2} 48 ${xL} 34 L${xL + 3} 18 C${xL + 5} 9 ${xL + 12} 4 ${xL + 22} 4 H${xR - 22} C${xR - 12} 4 ${xR - 5} 9 ${xR - 3} 18 L${xR} 34 C${xR + 2} 48 ${xR + 6} 54 ${xR + shoulder} 54 H${W} Z`;
  const strokePath = `M0 51 H${xL - shoulder} C${xL - 6} 51 ${xL - 2} 46 ${xL} 33 L${xL + 3} 18 C${xL + 5} 9 ${xL + 12} 4 ${xL + 22} 4 H${xR - 22} C${xR - 12} 4 ${xR - 5} 9 ${xR - 3} 18 L${xR} 33 C${xR + 2} 46 ${xR + 6} 51 ${xR + shoulder} 51 H${W}`;
  const beamLen = Math.max(120, Math.round(W * 0.16));
  const totalLen = Math.round(W + 140);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    return () => {
      if (autoCloseRef.current) clearTimeout(autoCloseRef.current);
    };
  }, []);

  const handleMobileChange = (e) => {
    const cleaned = e.target.value.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '').slice(0, 10);
    setForm((prev) => ({ ...prev, mobile: cleaned }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;
    setErrorMsg('');

    const student = form.student.trim();
    const guardian = form.guardian.trim();
    const mobile = form.mobile.trim();

    if (!student || !guardian || !/^[6-9]\d{9}$/.test(mobile)) {
      setStatus('error');
      setErrorMsg('Please enter student name, guardian name, and a valid 10-digit Indian mobile number.');
      return;
    }

    setStatus('loading');
    try {
      const apiUrl =
        import.meta.env.VITE_CONTACT_API_URL || 'https://jnv-website.vercel.app/api/contact';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: student,
          guardianName: guardian,
          mobile,
          enquirySource: 'Website Admission Callback Form',
          website: form.website,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('Server returned an unexpected response.');
      }
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Could not submit callback request.');
      }
      setStatus('success');
      setForm(INITIAL);
      if (autoCloseRef.current) clearTimeout(autoCloseRef.current);
      autoCloseRef.current = setTimeout(() => {
        setOpen(false);
        setStatus('idle');
      }, 5000);
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err?.message || `Unable to submit right now. Please call +91 ${SCHOOL_INFO.contact.phone}.`
      );
    }
  };

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          aria-hidden="true"
          className="fixed inset-0 z-[55] bg-[#020c39]/50 backdrop-blur-[2px] transition-opacity duration-300"
        />
      )}

      {/* Drawer Container */}
      <section
        aria-label="Admission Open Callback"
        className={`fixed bottom-0 left-0 right-0 z-[56] transition-transform duration-300 ease-[cubic-bezier(0.22,0.8,0.22,1)] ${
          open ? 'translate-y-0' : 'translate-y-[calc(100%-6px)] sm:translate-y-[calc(100%-7px)]'
        }`}
      >
        {/* Unified Seamless Border + Floating Tab */}
        <div
          ref={barRef}
          className="relative h-0 w-full pointer-events-none"
          style={{
            '--jnv-beam-len': `${beamLen}px`,
            '--jnv-total-len': `${totalLen}px`,
          }}
        >
          <style>{`
            @keyframes jnvBeamSweep {
              0% { stroke-dashoffset: var(--jnv-total-len); opacity: 0; }
              6% { opacity: 1; }
              90% { opacity: 1; }
              100% { stroke-dashoffset: calc(-1 * var(--jnv-beam-len)); opacity: 0; }
            }
            @keyframes jnvTabGlow {
              0%, 34%, 66%, 100% { filter: drop-shadow(0 -4px 12px rgba(247,132,30,0.18)); }
              50% { filter: drop-shadow(0 -6px 18px rgba(253,186,116,0.52)); }
            }
            @keyframes jnvCapSync {
              0%, 38%, 64%, 100% { transform: translateY(0) rotate(0deg); }
              50% { transform: translateY(-2px) rotate(-6deg); }
            }
            .jnv-beam-path {
              stroke-dasharray: var(--jnv-beam-len) var(--jnv-total-len);
              animation: jnvBeamSweep 4.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
            }
            .jnv-tab-glow {
              animation: jnvTabGlow 4.5s ease-in-out infinite;
            }
            .jnv-cap-sync {
              animation: jnvCapSync 4.5s ease-in-out infinite;
            }
            .admission-form input,
            .admission-form input:focus,
            .admission-form input:focus-visible,
            .admission-form input:active {
              outline: none !important;
              outline-offset: 0 !important;
              border: none !important;
              box-shadow: none !important;
              background-color: transparent !important;
              --tw-ring-shadow: 0 0 #0000 !important;
              --tw-ring-offset-shadow: 0 0 #0000 !important;
            }
            .admission-input-wrapper:focus-within {
              border-color: #061C93 !important;
              box-shadow: 0 0 0 3px rgba(6, 28, 147, 0.12) !important;
            }
            @media (prefers-reduced-motion: reduce) {
              .jnv-beam-path, .jnv-tab-glow, .jnv-cap-sync { animation: none; }
            }
          `}</style>

          <svg
            aria-hidden="true"
            viewBox={`0 0 ${W} 54`}
            className="jnv-tab-glow block w-full h-[54px] -translate-y-[50px] overflow-visible"
          >
            <defs>
              <linearGradient id="jnvBorderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E66F0F" />
                <stop offset="35%" stopColor="#F7841E" />
                <stop offset="50%" stopColor="#FDBA74" />
                <stop offset="65%" stopColor="#F7841E" />
                <stop offset="100%" stopColor="#E66F0F" />
              </linearGradient>
              <linearGradient id="jnvBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F7841E" stopOpacity="0" />
                <stop offset="50%" stopColor="#FFF7ED" stopOpacity="1" />
                <stop offset="100%" stopColor="#FDBA74" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Solid fill under arch matching tab */}
            <path d={fillPath} fill="#F7841E" />
            {/* Continuous 3.5px gradient border along full width + tab outline */}
            <path
              d={strokePath}
              fill="none"
              stroke="url(#jnvBorderGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Animated travelling light beam */}
            <path
              d={strokePath}
              fill="none"
              stroke="url(#jnvBeamGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              className="jnv-beam-path"
            />
          </svg>

          {/* Clickable Label Inside Connected Tab */}
          <button
            ref={tabRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="admission-drawer-panel"
            className="pointer-events-auto absolute left-1/2 -translate-x-1/2 bottom-[2px] w-max min-h-[44px] px-5 py-2.5 sm:px-6 sm:py-3 bg-transparent text-white hover:text-white active:text-white font-bold text-[14px] sm:text-[15px] leading-none whitespace-nowrap inline-flex items-center gap-2 shrink-0 cursor-pointer transition-opacity duration-200 hover:opacity-90"
          >
            <GraduationCap className="jnv-cap-sync w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span className="shrink-0">Admission Open</span>
            <ChevronUp
              className={`w-[18px] h-[18px] shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Slide-up Panel */}
        <div
          id="admission-drawer-panel"
          className="relative max-h-[calc(100dvh-64px)] overflow-hidden bg-[#FAFBFD] border-t-[4px] border-[#F7841E] px-5 sm:px-8 pt-6 sm:pt-7 pb-[calc(20px+env(safe-area-inset-bottom))] text-center shadow-[0_-12px_40px_rgba(6,28,147,0.16)]"
        >
          {/* Notebook Grid Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.45]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(6,28,147,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,28,147,0.05) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          {/* Soft Blue & Orange Edge Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 42% 85% at 0% 50%, rgba(6,28,147,0.10) 0%, transparent 72%), radial-gradient(ellipse 42% 85% at 100% 50%, rgba(247,132,30,0.12) 0%, transparent 72%)',
            }}
          />

          {/* Left Educational Doodle Overlay */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            fill="none"
            className="pointer-events-none hidden sm:block absolute left-1 lg:left-6 bottom-0 w-36 lg:w-48 h-auto opacity-[0.22]"
          >
            <path
              d="M12 162C42 138 66 146 90 118C104 102 118 82 146 72"
              stroke="#F7841E"
              strokeWidth="1.6"
              strokeDasharray="4 5"
              strokeLinecap="round"
            />
            <path
              d="M148 70L178 58L164 88L158 76L148 70Z"
              stroke="#061C93"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M158 76L178 58" stroke="#061C93" strokeWidth="1.2" />
            <path
              d="M28 194C42 186 58 186 72 194C86 186 102 186 116 194V166C102 158 86 158 72 166C58 158 42 158 28 166V194Z"
              stroke="#061C93"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M72 166V194" stroke="#061C93" strokeWidth="1.4" />
            <path d="M38 175C48 172 56 173 64 176" stroke="#F7841E" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M80 176C88 173 96 172 106 175" stroke="#061C93" strokeWidth="1.2" strokeLinecap="round" />
            <polygon points="34,76 62,28 90,76" stroke="#061C93" strokeWidth="1.4" strokeLinejoin="round" />
            <circle cx="118" cy="40" r="3" fill="#F7841E" />
            <path d="M108 124L110 130L116 132L110 134L108 140L106 134L100 132L106 130L108 124Z" stroke="#F7841E" strokeWidth="1.3" strokeLinejoin="round" />
            <text x="16" y="114" fill="#061C93" fontSize="18" fontFamily="serif">π</text>
            <text x="134" y="182" fill="#061C93" fontSize="16" fontFamily="serif">√</text>
          </svg>

          {/* Right Educational Doodle Overlay */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            fill="none"
            className="pointer-events-none hidden sm:block absolute right-1 lg:right-6 bottom-0 w-36 lg:w-48 h-auto opacity-[0.22]"
          >
            <g transform="rotate(-38 150 110)">
              <rect x="132" y="64" width="16" height="84" rx="2" stroke="#061C93" strokeWidth="1.6" />
              <path d="M132 148L140 164L148 148" stroke="#F7841E" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M132 76H148" stroke="#F7841E" strokeWidth="1.4" />
            </g>
            <polygon points="82,194 166,194 166,126" stroke="#F7841E" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="108,184 156,184 156,144" stroke="#061C93" strokeWidth="1.1" strokeLinejoin="round" />
            <path
              d="M42 64C68 38 118 32 152 54"
              stroke="#061C93"
              strokeWidth="1.4"
              strokeDasharray="4 5"
              strokeLinecap="round"
            />
            <path d="M62 84L64 90L70 92L64 94L62 100L60 94L54 92L60 90L62 84Z" stroke="#F7841E" strokeWidth="1.3" strokeLinejoin="round" />
            <circle cx="176" cy="52" r="3.5" stroke="#061C93" strokeWidth="1.4" />
            <text x="176" y="108" fill="#F7841E" fontSize="18" fontFamily="serif">∑</text>
            <text x="36" y="156" fill="#061C93" fontSize="18" fontFamily="serif">+</text>
          </svg>

          {/* Content */}
          <div className="relative z-10 overflow-y-auto max-h-[calc(100dvh-100px)]">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#061C93]">
              <span className="w-7 h-[2px] rounded-full bg-[#F7841E]" aria-hidden="true" />
              <span>{SCHOOL_INFO.brandName}</span>
              <span className="w-7 h-[2px] rounded-full bg-[#F7841E]" aria-hidden="true" />
            </p>

            <h2 className="mt-1.5 text-2xl sm:text-4xl font-bold tracking-tight text-[#031052] leading-tight">
              Let’s talk about{' '}
              <span
                className="relative inline-block text-[#061C93] font-bold text-[1.35em] leading-none px-1"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                admissions
                <svg
                  viewBox="0 0 240 16"
                  preserveAspectRatio="none"
                  className="absolute left-0 -bottom-1.5 w-full h-3.5 fill-none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 12C54 4 148 2 236 9"
                    stroke="#F7841E"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M18 14C78 9 162 8 220 12"
                    stroke="#F7841E"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-2.5 text-xs sm:text-sm text-[#475467] max-w-md mx-auto">
              Ask about fees, documents or how to apply. We’ll call you back.
            </p>

            {status === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 max-w-md mx-auto p-5 rounded-2xl bg-white border border-[#bbf7d0] shadow-[0_8px_24px_rgba(21,128,61,0.12)] flex flex-col items-center gap-2 text-center animate-in fade-in zoom-in-95 duration-300"
              >
                <span className="w-12 h-12 rounded-full bg-[#dcfce7] text-[#15803d] inline-flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 animate-bounce" aria-hidden="true" />
                </span>
                <p className="text-base sm:text-lg font-bold text-[#031052]">
                  Thank You for Your Interest!
                </p>
                <p className="text-xs sm:text-sm text-[#475467]">
                  Your callback request has been received. Our admissions team will contact you
                  shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="admission-form mt-5 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] gap-3 text-left items-end"
              >
                {/* Honeypot spam protection */}
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <label className="block text-xs sm:text-sm font-semibold text-[#031052]">
                  Student Name
                  <span className={WRAPPER_CLASS}>
                    <span className="w-7 h-7 rounded-lg bg-[#f0f3ff] text-[#061C93] inline-flex items-center justify-center shrink-0">
                      <User className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <input
                      ref={studentInputRef}
                      type="text"
                      value={form.student}
                      onChange={(e) => setForm((p) => ({ ...p, student: e.target.value }))}
                      placeholder="Student’s full name"
                      maxLength={80}
                      required
                      className={INPUT_CLASS}
                    />
                  </span>
                </label>

                <label className="block text-xs sm:text-sm font-semibold text-[#031052]">
                  Contact Number
                  <span className={WRAPPER_CLASS}>
                    <span className="px-2 py-1 rounded-lg bg-[#f0f3ff] text-xs font-bold text-[#061C93] shrink-0">
                      +91
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={form.mobile}
                      onChange={handleMobileChange}
                      placeholder="10-digit number"
                      required
                      className={INPUT_CLASS}
                    />
                  </span>
                </label>

                <label className="block text-xs sm:text-sm font-semibold text-[#031052]">
                  Guardian Name
                  <span className={WRAPPER_CLASS}>
                    <span className="w-7 h-7 rounded-lg bg-[#f0f3ff] text-[#061C93] inline-flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <input
                      type="text"
                      value={form.guardian}
                      onChange={(e) => setForm((p) => ({ ...p, guardian: e.target.value }))}
                      placeholder="Guardian’s full name"
                      maxLength={80}
                      required
                      className={INPUT_CLASS}
                    />
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="h-12 px-6 rounded-xl bg-[#061C93] hover:bg-[#041569] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(6,28,147,0.24)] cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:hover:translate-y-0 whitespace-nowrap"
                >
                  {status === 'loading' ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <PhoneCall className="w-4 h-4 text-[#F7841E]" aria-hidden="true" />
                  )}
                  <span>{status === 'loading' ? 'Submitting...' : 'Request Callback'}</span>
                </button>
              </form>
            )}

            {status === 'error' && errorMsg && (
              <p
                role="alert"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#b91c1c]"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </p>
            )}

            <p className="mt-3 text-xs text-[#475467]">
              Prefer to call?{' '}
              <a
                href={`tel:+91${SCHOOL_INFO.contact.phone}`}
                className="font-bold text-[#061C93] hover:underline"
              >
                +91 {SCHOOL_INFO.contact.phone}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
