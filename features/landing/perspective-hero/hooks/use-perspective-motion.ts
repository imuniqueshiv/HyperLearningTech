"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  useMotionValue,
  useSpring,
  useTransform,
  type AnimationPlaybackControls,
} from "framer-motion";
import {
  INSPECT_ANGLES,
  PERSPECTIVE_PRESETS,
  resolveViewportTier,
  type PerspectiveAngles,
  type ViewportTier,
} from "../perspective-presets";

export {
  INSPECT_ANGLES,
  PERSPECTIVE_PRESETS,
  resolveViewportTier,
  type PerspectiveAngles,
  type ViewportTier,
};

const MODE_TRANSITION_DURATION = 0.46;
const MODE_TRANSITION_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

function lerp(from: number, to: number, t: number): number {
  return from + (to - from) * t;
}

export function usePerspectiveMotion({
  isInspecting,
  reducedMotion,
}: {
  isInspecting: boolean;
  reducedMotion: boolean;
}) {
  const [tier, setTier] = useState<ViewportTier>("desktop");
  const [canParallax, setCanParallax] = useState(false);

  useEffect(() => {
    const syncViewport = () => {
      setTier(resolveViewportTier(window.innerWidth));
      const finePointer = window.matchMedia("(pointer: fine)").matches;
      setCanParallax(finePointer && window.innerWidth >= 1024);
    };
    syncViewport();
    window.addEventListener("resize", syncViewport, { passive: true });
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  const tiltPreset = PERSPECTIVE_PRESETS[tier];
  const isFlatTarget = reducedMotion || isInspecting;
  const target = isFlatTarget ? INSPECT_ANGLES : tiltPreset;

  const translateX = useMotionValue(target.translateXPx);
  const baseRotateX = useMotionValue(target.rotateX);
  const baseRotateY = useMotionValue(target.rotateY);
  const baseRotateZ = useMotionValue(target.rotateZ);
  const baseScale = useMotionValue(target.scale);
  const depthWeight = useMotionValue(isFlatTarget ? 0 : 1);

  const animControlsRef = useRef<AnimationPlaybackControls | null>(null);
  const isTransitioningRef = useRef(false);
  const prevInspectRef = useRef(isInspecting);
  const hasMountedRef = useRef(false);

  // Smooth spring solely for desktop fine-pointer parallax (suspended during mode transitions).
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxSpring = { stiffness: 170, damping: 26, mass: 0.8 };
  const smoothX = useSpring(rawX, parallaxSpring);
  const smoothY = useSpring(rawY, parallaxSpring);

  const parallaxActive = canParallax && !reducedMotion && !isInspecting;

  useEffect(() => {
    const modeChanged = prevInspectRef.current !== isInspecting;
    prevInspectRef.current = isInspecting;

    const targetDepth = isFlatTarget ? 0 : 1;

    // On first hydration sync, responsive viewport resize, or reduced motion, snap immediately with no transition jitter.
    if (!hasMountedRef.current || reducedMotion || !modeChanged) {
      hasMountedRef.current = true;
      animControlsRef.current?.stop();
      isTransitioningRef.current = false;
      rawX.jump(0);
      rawY.jump(0);
      translateX.jump(target.translateXPx);
      baseRotateX.jump(target.rotateX);
      baseRotateY.jump(target.rotateY);
      baseRotateZ.jump(target.rotateZ);
      baseScale.jump(target.scale);
      depthWeight.jump(targetDepth);
      return;
    }

    animControlsRef.current?.stop();
    rawX.set(0);
    rawY.set(0);

    const startX = translateX.get();
    const startRX = baseRotateX.get();
    const startRY = baseRotateY.get();
    const startRZ = baseRotateZ.get();
    const startScale = baseScale.get();
    const startDepth = depthWeight.get();

    isTransitioningRef.current = true;

    const controls = animate(0, 1, {
      duration: MODE_TRANSITION_DURATION,
      ease: MODE_TRANSITION_EASE,
      onUpdate: (p) => {
        translateX.set(lerp(startX, target.translateXPx, p));
        baseRotateX.set(lerp(startRX, target.rotateX, p));
        baseRotateY.set(lerp(startRY, target.rotateY, p));
        baseRotateZ.set(lerp(startRZ, target.rotateZ, p));
        baseScale.set(lerp(startScale, target.scale, p));
        depthWeight.set(lerp(startDepth, targetDepth, p));
      },
      onComplete: () => {
        isTransitioningRef.current = false;
      },
      onStop: () => {
        isTransitioningRef.current = false;
      },
    });
    animControlsRef.current = controls;

    return () => {
      controls.stop();
    };
  }, [
    isInspecting,
    isFlatTarget,
    reducedMotion,
    target.translateXPx,
    target.rotateX,
    target.rotateY,
    target.rotateZ,
    target.scale,
    translateX,
    baseRotateX,
    baseRotateY,
    baseRotateZ,
    baseScale,
    depthWeight,
    rawX,
    rawY,
  ]);

  const tiltDeltaX = useTransform(smoothY, [-1, 1], [1.4, -1.4]);
  const tiltDeltaY = useTransform(smoothX, [-1, 1], [-1.4, 1.4]);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!parallaxActive || isTransitioningRef.current) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      rawX.set(Math.max(-1, Math.min(1, nx)));
      rawY.set(Math.max(-1, Math.min(1, ny)));
    },
    [parallaxActive, rawX, rawY]
  );

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return {
    tier,
    base: target,
    tiltPreset,
    translateX,
    baseRotateX,
    baseRotateY,
    baseRotateZ,
    baseScale,
    depthWeight,
    parallaxActive,
    tiltDeltaX,
    tiltDeltaY,
    handlePointerMove,
    handlePointerLeave,
  };
}
