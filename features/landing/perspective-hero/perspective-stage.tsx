"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion";
import { usePerspectiveMotion } from "./hooks/use-perspective-motion";

interface PerspectiveStageProps {
  heroSectionRef: React.RefObject<HTMLElement | null>;
  isInspecting: boolean;
  reducedMotion: boolean;
  onExitInspect: () => void;
  children: React.ReactNode;
}

export function PerspectiveStage({
  heroSectionRef,
  isInspecting,
  reducedMotion,
  onExitInspect,
  children,
}: PerspectiveStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  const {
    tier,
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
  } = usePerspectiveMotion({
    isInspecting,
    reducedMotion,
  });

  useEffect(() => {
    if (!isInspecting) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onExitInspect();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isInspecting, onExitInspect]);

  const { scrollYProgress } = useScroll({
    target: heroSectionRef,
    offset: ["start start", "end start"],
  });

  const rawScrollShiftY = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const isWideTier = tier === "desktop" || tier === "laptop";

  // Smoothly scale down scroll depth offset as the user enters 2D Inspect mode to prevent any vertical jump.
  const effectiveScrollY = useTransform(
    [rawScrollShiftY, depthWeight],
    ([sy, w]: number[]) => (isWideTier && !reducedMotion ? sy * w : 0)
  );

  const effectiveRotateX = useTransform(
    [baseRotateX, tiltDeltaX, depthWeight],
    ([bx, dx, w]: number[]) => bx + (parallaxActive ? dx * w : 0)
  );
  const effectiveRotateY = useTransform(
    [baseRotateY, tiltDeltaY, depthWeight],
    ([by, dy, w]: number[]) => by + (parallaxActive ? dy * w : 0)
  );

  const dynamicTransform = useMotionTemplate`translate3d(${translateX}px, 0px, 0px) rotateX(${effectiveRotateX}deg) rotateY(${effectiveRotateY}deg) rotateZ(${baseRotateZ}deg) scale(${baseScale})`;

  return (
    <div
      ref={stageRef}
      id="learning-overview"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`workspace-viewport relative mx-auto w-full max-w-[1600px] scroll-mt-20 px-4 sm:px-8 md:px-12 lg:px-14 xl:px-16 ${
        reducedMotion
          ? "mt-5 pb-10 sm:mt-7 sm:pb-12"
          : "mt-2 pt-4 pb-10 sm:mt-4 sm:pt-6 sm:pb-14 lg:-mt-[42px] lg:pt-[86px] lg:pb-[104px] xl:-mt-[64px] xl:pt-[96px] xl:pb-[112px] min-[1440px]:-mt-[76px] min-[1440px]:pt-[100px] min-[1440px]:pb-[116px]"
      }`}
    >
      {/* Subtle Localized Midnight-Blue Atmospheric Light Strictly Behind Workspace */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-8 -z-10 flex justify-center overflow-visible"
      >
        <div className="h-[460px] w-[min(1120px,95vw)] rounded-full bg-[radial-gradient(ellipse_at_55%_42%,rgba(38,59,99,0.09)_0%,rgba(229,235,245,0.22)_42%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_55%_40%,rgba(21,37,65,0.58)_0%,rgba(16,29,58,0.24)_46%,transparent_72%)]" />
      </div>

      {/* Perspective container stays fixed in layout space so 2D/3D toggles never trigger reflow or WebGL resize */}
      <motion.div
        style={{
          perspective: `${tiltPreset.perspective}px`,
          perspectiveOrigin: "50% 40%",
          y: effectiveScrollY,
        }}
        className="hero-workspace-reveal relative mx-auto max-w-[1140px]"
      >
        {/* Unified GPU-only 3D plane (single coordinated transform, no competing CSS transition) */}
        <motion.div
          data-testid="learning-workspace-plane"
          data-inspecting={isInspecting ? "true" : "false"}
          data-tier={tier}
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "center center",
            transform: reducedMotion ? "none" : dynamicTransform,
          }}
        >
          {/* Physical Edge Rim Highlight */}
          <div className="relative rounded-[15px] bg-gradient-to-br from-black/10 via-black/5 to-transparent p-px dark:from-white/15 dark:via-white/[0.06] dark:to-transparent">
            {children}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
