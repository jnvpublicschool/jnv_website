import { getBreakpointFromWidth } from './deviceBreakpoints';
import {
  detectInteractionCapabilities,
  detectPerformanceAndNetwork,
} from './deviceCapabilities';
import { DEFAULT_DEVICE_STATE } from './deviceDefaults';

function detectOperatingSystem() {
  if (typeof navigator === 'undefined') return 'unknown';
  const ua = navigator.userAgent || '';
  const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
  const combined = `${platform} ${ua}`.toLowerCase();

  if (/iphone|ipod/.test(combined)) return 'ios';
  if (/ipad/.test(combined) || (/mac/.test(combined) && navigator.maxTouchPoints > 1)) {
    return 'ipados';
  }
  if (/android/.test(combined)) return 'android';
  if (/cros/.test(combined)) return 'chromeos';
  if (/mac/.test(combined)) return 'macos';
  if (/win/.test(combined)) return 'windows';
  if (/linux/.test(combined)) return 'linux';
  return 'unknown';
}

function detectBrowser() {
  if (typeof navigator === 'undefined') return 'unknown';
  const ua = navigator.userAgent || '';

  if (/samsungbrowser/i.test(ua)) return 'samsung-internet';
  if (/edg\//i.test(ua)) return 'edge';
  if (/firefox|fxios/i.test(ua)) return 'firefox';
  if (/chrome|crios/i.test(ua) && !/edg\//i.test(ua)) return 'chrome';
  if (/safari/i.test(ua) && !/chrome|crios|android/i.test(ua)) return 'safari';
  return 'other';
}

function classifyDevice({
  viewportWidth,
  screenWidth,
  operatingSystem,
  isTouchDevice,
  hasFinePointer,
  isHybridDevice,
}) {
  if (operatingSystem === 'ios' || (operatingSystem === 'android' && viewportWidth < 768)) {
    return 'mobile';
  }
  if (operatingSystem === 'ipados' || (operatingSystem === 'android' && viewportWidth >= 768 && viewportWidth < 1280)) {
    return 'tablet';
  }
  if (isHybridDevice && viewportWidth >= 1024) {
    return 'touch-laptop';
  }
  if (viewportWidth < 640 && isTouchDevice && !hasFinePointer) {
    return 'mobile';
  }
  if (viewportWidth >= 640 && viewportWidth < 1024 && isTouchDevice && !hasFinePointer) {
    return 'tablet';
  }
  if (viewportWidth >= 1920 || screenWidth >= 2560) {
    return viewportWidth >= 2560 ? 'ultra-wide' : 'large-desktop';
  }
  if (viewportWidth >= 1440) {
    return 'desktop';
  }
  if (viewportWidth >= 1024) {
    return 'laptop';
  }
  return 'mobile';
}

export function analyzeDevice() {
  if (typeof window === 'undefined') {
    return DEFAULT_DEVICE_STATE;
  }

  const viewportWidth = window.innerWidth || document.documentElement.clientWidth || 1280;
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 800;

  const vv = window.visualViewport;
  const visualViewportWidth = vv ? Math.round(vv.width) : viewportWidth;
  const visualViewportHeight = vv ? Math.round(vv.height) : viewportHeight;

  const screenWidth = window.screen?.width || viewportWidth;
  const screenHeight = window.screen?.height || viewportHeight;
  const availableScreenWidth = window.screen?.availWidth || screenWidth;
  const availableScreenHeight = window.screen?.availHeight || screenHeight;
  const devicePixelRatio = window.devicePixelRatio || 1;

  const orientation = viewportWidth >= viewportHeight ? 'landscape' : 'portrait';
  const aspectRatio = Number((viewportWidth / Math.max(viewportHeight, 1)).toFixed(2));
  const breakpoint = getBreakpointFromWidth(viewportWidth);

  const operatingSystem = detectOperatingSystem();
  const browser = detectBrowser();
  const interaction = detectInteractionCapabilities();
  const perfNet = detectPerformanceAndNetwork();

  const deviceType = classifyDevice({
    viewportWidth,
    screenWidth,
    operatingSystem,
    isTouchDevice: interaction.isTouchDevice,
    hasFinePointer: interaction.hasFinePointer,
    isHybridDevice: interaction.isHybridDevice,
  });

  const isMobile = deviceType === 'mobile' || breakpoint === 'xs' || breakpoint === 'sm' || breakpoint === 'md';
  const isTablet = deviceType === 'tablet' || breakpoint === 'tablet';
  const isLaptop = deviceType === 'laptop' || deviceType === 'touch-laptop' || breakpoint === 'laptop';
  const isDesktop =
    deviceType === 'desktop' ||
    deviceType === 'large-desktop' ||
    deviceType === 'ultra-wide' ||
    breakpoint === 'desktop' ||
    breakpoint === 'large-desktop' ||
    breakpoint === 'ultra-wide';
  const isKeyboardOpen = Boolean(vv && viewportHeight - visualViewportHeight > 140);
  const isShortViewport = visualViewportHeight < 560;
  const zoomScale = vv && typeof vv.scale === 'number' ? Number(vv.scale.toFixed(2)) : 1;

  return {
    deviceType,
    operatingSystem,
    browser,
    viewportWidth,
    viewportHeight,
    visualViewportWidth,
    visualViewportHeight,
    screenWidth,
    screenHeight,
    availableScreenWidth,
    availableScreenHeight,
    devicePixelRatio,
    orientation,
    aspectRatio,
    breakpoint,
    isMobile,
    isTablet,
    isLaptop,
    isDesktop,
    isKeyboardOpen,
    isShortViewport,
    zoomScale,
    isHighDensityDisplay: devicePixelRatio > 1.5,
    ...interaction,
    ...perfNet,
  };
}

