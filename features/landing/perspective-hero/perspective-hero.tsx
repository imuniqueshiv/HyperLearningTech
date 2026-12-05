"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";
import { useVisibility } from "./hooks/use-visibility";
import { useDemoTimeline } from "./hooks/use-demo-timeline";
import { PerspectiveStage } from "./perspective-stage";
import { LearningWorkspace } from "./learning-workspace";

function subscribeReducedMotion(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

interface PerspectiveHeroWorkspaceProps {
  children?: React.ReactNode;
}

export function PerspectiveHeroShell({
  children,
}: PerspectiveHeroWorkspaceProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const [isInspecting, setIsInspecting] = useState(true);
  const { isVisible } = useVisibility(heroRef, 0.05);

  const {
    activeScene,
    isAutoPlaying,
    runNonce,
    timerNonce,
    selectScene,
    togglePlay,
    restart,
  } = useDemoTimeline({
    isVisible,
    reducedMotion,
  });

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={heroRef}
        id="Home"
        aria-label="HyperLearningTech platform introduction"
        className="perspective-hero-root relative w-full scroll-mt-16 overflow-clip bg-[var(--hero-bg)] pb-6 text-[var(--hero-text-primary)] font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif] md:scroll-mt-[72px] lg:pb-10"
      >
        <span
          id="hero"
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 scroll-mt-16 md:scroll-mt-[72px]"
        />

        {/* Subtle Localized Atmospheric Light at Upper Canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div className="absolute right-[-8%] top-[-120px] h-[520px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(38,59,99,0.065)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(18,40,74,0.34)_0%,transparent_68%)]" />
        </div>

        {/* Server-rendered headline, value proposition, and CTAs */}
        <div className="relative z-20">{children}</div>

        {/* 3D Perspective Product Stage */}
        <div className="relative z-10">
          <PerspectiveStage
            heroSectionRef={heroRef}
            isInspecting={isInspecting}
            reducedMotion={reducedMotion}
            onExitInspect={() => setIsInspecting(false)}
          >
            <LearningWorkspace
              activeScene={activeScene}
              isAutoPlaying={isAutoPlaying}
              isInspecting={isInspecting}
              isVisible={isVisible}
              reducedMotion={reducedMotion}
              runNonce={runNonce}
              timerNonce={timerNonce}
              onSelectScene={selectScene}
              onTogglePlay={togglePlay}
              onRestart={restart}
              onToggleInspect={() => setIsInspecting((prev) => !prev)}
            />
          </PerspectiveStage>
        </div>

        {/* Subtle floor transition strip matching landing canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-10 bg-gradient-to-b from-transparent to-[var(--hero-bg)]"
        />
      </section>
    </MotionConfig>
  );
}
