import { useEffect, useState } from 'react';
import { Languages } from 'lucide-react';

function getInitialLang() {
  if (typeof document === 'undefined') return 'en';
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
  if (match && match[1].endsWith('/hi')) return 'hi';
  return 'en';
}

function setGoogTransCookie(lang) {
  const value = lang === 'hi' ? '/en/hi' : '/en/en';
  document.cookie = `googtrans=${value}; path=/`;
  document.cookie = `googtrans=${value}; path=/; domain=${window.location.hostname}`;
}

export function LanguageSwitcher({ className = '', compact = false }) {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (!window.googleTranslateElementInit) {
      window.googleTranslateElementInit = () => {
        if (!window.google?.translate?.TranslateElement) return;
        const container = document.getElementById('google_translate_element');
        if (!container || container.childElementCount > 0) return;

        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,hi',
            autoDisplay: false,
          },
          'google_translate_element'
        );
      };
    }

    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src =
        'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const toggleLanguage = () => {
    const nextLang = lang === 'en' ? 'hi' : 'en';
    setLang(nextLang);
    setGoogTransCookie(nextLang);

    const select = document.querySelector('.goog-te-combo');
    if (select) {
      select.value = nextLang;
      select.dispatchEvent(new Event('change'));
    } else {
      window.location.reload();
    }
  };

  return (
    <div className={`inline-flex items-center ${className}`}>
      <div id="google_translate_element" className="hidden" aria-hidden="true" />
      <button
        type="button"
        onClick={toggleLanguage}
        aria-label={lang === 'en' ? 'Switch language to Hindi' : 'Switch language to English'}
        className={
          compact
            ? 'notranslate inline-flex items-center gap-1 px-2 py-0.5 rounded-[var(--radius-sm)] border border-white/25 bg-white/10 hover:bg-white/20 text-[11px] sm:text-xs font-medium text-white transition-colors cursor-pointer'
            : 'notranslate touch-target inline-flex items-center gap-1.5 px-3 py-2 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)] hover:bg-[var(--color-primary-soft)] text-xs sm:text-sm font-semibold text-[var(--color-primary)] transition-colors cursor-pointer'
        }
      >
        <Languages
          className={
            compact
              ? 'w-3 h-3 text-[var(--color-accent)]'
              : 'w-4 h-4 text-[var(--color-secondary)]'
          }
          aria-hidden="true"
        />
        <span>{lang === 'en' ? 'EN | हिं' : 'हिं | EN'}</span>
      </button>
    </div>
  );
}

