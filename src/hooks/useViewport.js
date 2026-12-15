import { useDevice } from '../core/device/useDevice';

export function useViewport() {
  const {
    viewportWidth,
    viewportHeight,
    visualViewportWidth,
    visualViewportHeight,
    orientation,
    breakpoint,
  } = useDevice();

  return {
    width: viewportWidth,
    height: viewportHeight,
    visualWidth: visualViewportWidth,
    visualHeight: visualViewportHeight,
    orientation,
    breakpoint,
  };
}

