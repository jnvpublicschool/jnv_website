/**
 * Privacy-safe Google Analytics 4 (GA4) helper.
 * Remains dormant until VITE_GA_MEASUREMENT_ID is configured with the school's actual ID.
 * Never transmits student names, phone numbers, email addresses or other PII.
 */

let initialized = false;

export function getMeasurementId() {
  return import.meta.env?.VITE_GA_MEASUREMENT_ID?.trim() || '';
}

export function initAnalytics() {
  if (typeof window === 'undefined' || initialized) return;
  const measurementId = getMeasurementId();
  if (!measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId)) return;

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false,
    anonymize_ip: true,
  });

  if (!document.getElementById('ga4-gtag-script')) {
    const script = document.createElement('script');
    script.id = 'ga4-gtag-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }
}

export function trackPageView(pagePath, pageTitle) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle,
  });
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  // Strip potentially sensitive keys defensively before dispatching
  const safeParams = { ...params };
  delete safeParams.name;
  delete safeParams.parentName;
  delete safeParams.studentName;
  delete safeParams.phone;
  delete safeParams.mobile;
  delete safeParams.email;
  window.gtag('event', eventName, safeParams);
}
