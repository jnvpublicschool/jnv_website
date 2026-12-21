function safeMatchMedia(query) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  try {
    return window.matchMedia(query).matches;
  } catch {
    return false;
  }
}

export function detectInteractionCapabilities() {
  if (typeof window === 'undefined') {
    return {
      isTouchDevice: false,
      hasHover: true,
      hasFinePointer: true,
      hasCoarsePointer: false,
      isHybridDevice: false,
      prefersReducedMotion: false,
      prefersHighContrast: false,
      prefersDarkMode: false,
    };
  }

  const hasTouchEvents =
    'ontouchstart' in window ||
    (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);
  const hasFinePointer = safeMatchMedia('(pointer: fine)') || safeMatchMedia('(any-pointer: fine)');
  const hasCoarsePointer = safeMatchMedia('(pointer: coarse)') || safeMatchMedia('(any-pointer: coarse)');
  const hasHover = safeMatchMedia('(hover: hover)') || safeMatchMedia('(any-hover: hover)');

  return {
    isTouchDevice: Boolean(hasTouchEvents || hasCoarsePointer),
    hasHover,
    hasFinePointer,
    hasCoarsePointer,
    isHybridDevice: Boolean(hasFinePointer && (hasCoarsePointer || hasTouchEvents)),
    prefersReducedMotion: safeMatchMedia('(prefers-reduced-motion: reduce)'),
    prefersHighContrast: safeMatchMedia('(prefers-contrast: more)'),
    prefersDarkMode: safeMatchMedia('(prefers-color-scheme: dark)'),
  };
}

export function detectPerformanceAndNetwork() {
  if (typeof navigator === 'undefined') {
    return {
      hardwareConcurrency: null,
      deviceMemory: null,
      isDataSaverEnabled: false,
      connectionType: 'unknown',
      isLowPerformanceDevice: false,
    };
  }

  const hardwareConcurrency =
    typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : null;
  const deviceMemory =
    typeof navigator.deviceMemory === 'number' ? navigator.deviceMemory : null;

  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const isDataSaverEnabled = Boolean(conn && conn.saveData);
  const connectionType = conn && conn.effectiveType ? String(conn.effectiveType) : 'unknown';

  const lowCpu = hardwareConcurrency !== null && hardwareConcurrency <= 2;
  const lowRam = deviceMemory !== null && deviceMemory <= 2;
  const slowNet = connectionType === 'slow-2g' || connectionType === '2g';

  return {
    hardwareConcurrency,
    deviceMemory,
    isDataSaverEnabled,
    connectionType,
    isLowPerformanceDevice: Boolean(lowCpu || lowRam || slowNet),
  };
}

