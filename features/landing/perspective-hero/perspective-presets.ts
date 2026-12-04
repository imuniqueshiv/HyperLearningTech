export type ViewportTier = "desktop" | "laptop" | "tablet" | "mobile";

export interface PerspectiveAngles {
  perspective: number;
  translateXPx: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
}

export const PERSPECTIVE_PRESETS: Record<ViewportTier, PerspectiveAngles> = {
  desktop: {
    perspective: 2200,
    translateXPx: 38,
    rotateX: 10,
    rotateY: -6,
    rotateZ: -9,
    scale: 0.96,
  },
  laptop: {
    perspective: 2200,
    translateXPx: 20,
    rotateX: 9.5,
    rotateY: -5,
    rotateZ: -7.5,
    scale: 0.89,
  },
  tablet: {
    perspective: 2000,
    translateXPx: 0,
    rotateX: 6,
    rotateY: -2.5,
    rotateZ: -3.5,
    scale: 0.91,
  },
  mobile: {
    perspective: 1600,
    translateXPx: 0,
    rotateX: 2.5,
    rotateY: 0,
    rotateZ: -0.75,
    scale: 0.96,
  },
};

export const INSPECT_ANGLES: PerspectiveAngles = {
  perspective: 2200,
  translateXPx: 0,
  rotateX: 0,
  rotateY: 0,
  rotateZ: 0,
  scale: 1,
};

export function resolveViewportTier(width: number): ViewportTier {
  if (width >= 1440) return "desktop";
  if (width >= 1024) return "laptop";
  if (width >= 768) return "tablet";
  return "mobile";
}
