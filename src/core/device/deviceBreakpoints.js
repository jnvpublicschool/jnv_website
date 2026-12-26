export const BREAKPOINTS = {
  xs: { min: 0, max: 359 },
  sm: { min: 360, max: 479 },
  md: { min: 480, max: 767 },
  tablet: { min: 768, max: 1023 },
  laptop: { min: 1024, max: 1279 },
  desktop: { min: 1280, max: 1535 },
  'large-desktop': { min: 1536, max: 1919 },
  'ultra-wide': { min: 1920, max: Infinity },
};

export function getBreakpointFromWidth(width) {
  if (width < 360) return 'xs';
  if (width < 480) return 'sm';
  if (width < 768) return 'md';
  if (width < 1024) return 'tablet';
  if (width < 1280) return 'laptop';
  if (width < 1536) return 'desktop';
  if (width < 1920) return 'large-desktop';
  return 'ultra-wide';
}
