export const BREAKPOINTS = {
  xs: { min: 0, max: 479 },
  sm: { min: 480, max: 639 },
  md: { min: 640, max: 767 },
  lg: { min: 768, max: 1023 },
  xl: { min: 1024, max: 1279 },
  '2xl': { min: 1280, max: 1535 },
  '3xl': { min: 1536, max: 1919 },
  '4xl': { min: 1920, max: Infinity },
};

export function getBreakpointFromWidth(width) {
  if (width < 480) return 'xs';
  if (width < 640) return 'sm';
  if (width < 768) return 'md';
  if (width < 1024) return 'lg';
  if (width < 1280) return 'xl';
  if (width < 1536) return '2xl';
  if (width < 1920) return '3xl';
  return '4xl';
}

