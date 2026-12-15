import { useEffect, useMemo, useState } from 'react';
import { DeviceContext } from './DeviceContext';
import { analyzeDevice } from './DeviceAnalyzer';

function syncHtmlAttributes(state) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-device', state.deviceType);
  root.setAttribute('data-os', state.operatingSystem);
  root.setAttribute('data-browser', state.browser);
  root.setAttribute('data-breakpoint', state.breakpoint);
  root.setAttribute('data-orientation', state.orientation);
  root.setAttribute('data-pointer', state.hasFinePointer ? 'fine' : 'coarse');
  root.setAttribute('data-touch', String(state.isTouchDevice));
  root.setAttribute('data-motion', state.prefersReducedMotion ? 'reduced' : 'full');
}

export function DeviceProvider({ children }) {
  const [deviceState, setDeviceState] = useState(() => analyzeDevice());

  useEffect(() => {
    let rafId = null;

    const updateDevice = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      rafId = requestAnimationFrame(() => {
        const next = analyzeDevice();
        syncHtmlAttributes(next);
        setDeviceState((prev) => {
          const keys = Object.keys(next);
          const changed = keys.some((k) => prev[k] !== next[k]);
          return changed ? next : prev;
        });
      });
    };

    syncHtmlAttributes(deviceState);

    window.addEventListener('resize', updateDevice, { passive: true });
    window.addEventListener('orientationchange', updateDevice, { passive: true });

    const vv = window.visualViewport;
    if (vv) {
      vv.addEventListener('resize', updateDevice, { passive: true });
    }

    const mediaQueries = [
      '(prefers-reduced-motion: reduce)',
      '(prefers-contrast: more)',
      '(prefers-color-scheme: dark)',
      '(pointer: fine)',
      '(hover: hover)',
    ];

    const mqls = mediaQueries
      .map((q) => {
        try {
          return window.matchMedia(q);
        } catch {
          return null;
        }
      })
      .filter(Boolean);

    mqls.forEach((mql) => {
      if (typeof mql.addEventListener === 'function') {
        mql.addEventListener('change', updateDevice);
      }
    });

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener('resize', updateDevice);
      window.removeEventListener('orientationchange', updateDevice);
      if (vv) {
        vv.removeEventListener('resize', updateDevice);
      }
      mqls.forEach((mql) => {
        if (typeof mql.removeEventListener === 'function') {
          mql.removeEventListener('change', updateDevice);
        }
      });
    };
  }, []);

  const value = useMemo(() => deviceState, [deviceState]);

  return <DeviceContext.Provider value={value}>{children}</DeviceContext.Provider>;
}

