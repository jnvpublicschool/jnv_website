import { useDevice } from '../core/device/useDevice';

export function useAdaptiveMotion() {
  const { prefersReducedMotion, isLowPerformanceDevice } = useDevice();

  const shouldReduceMotion = prefersReducedMotion;
  const isSimplified = prefersReducedMotion || isLowPerformanceDevice;

  return {
    shouldReduceMotion,
    isSimplified,
    transition: {
      duration: shouldReduceMotion ? 0.01 : isSimplified ? 0.25 : 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
    viewportOnce: { once: true, amount: 0.15 },
  };
}

