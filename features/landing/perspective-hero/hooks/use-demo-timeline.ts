"use client";

import { useCallback, useEffect, useState } from "react";
import { HERO_SCENES } from "../demo-data";
import {
  createInitialTimelineState,
  reduceDemoTimeline,
  scheduleSceneAdvance,
  type DemoTimelineState,
} from "../timeline-reducer";
import type { HeroSceneId } from "../types";

export {
  createInitialTimelineState,
  reduceDemoTimeline,
  scheduleSceneAdvance,
  type DemoTimelineAction,
  type DemoTimelineState,
} from "../timeline-reducer";

export function useDemoTimeline({
  isVisible,
  reducedMotion,
}: {
  isVisible: boolean;
  reducedMotion: boolean;
}) {
  const [state, setState] = useState<DemoTimelineState>(() =>
    createInitialTimelineState(reducedMotion)
  );

  const activeScene = HERO_SCENES[state.sceneIndex] ?? HERO_SCENES[0];
  const isAutoPlaying =
    state.isAutoPlaying && !state.isUserPaused && !reducedMotion;
  const shouldTick = isAutoPlaying && isVisible;

  useEffect(() => {
    return scheduleSceneAdvance(
      shouldTick,
      activeScene.durationMs,
      () => setState((prev) => reduceDemoTimeline(prev, { type: "TICK_NEXT" })),
      {
        setTimeout: (fn, ms) => window.setTimeout(fn, ms),
        clearTimeout: (id) => window.clearTimeout(id),
      }
    );
  }, [
    shouldTick,
    activeScene.durationMs,
    state.sceneIndex,
    state.runNonce,
    state.timerNonce,
  ]);

  const selectScene = useCallback((sceneId: HeroSceneId) => {
    const idx = HERO_SCENES.findIndex((scene) => scene.id === sceneId);
    if (idx === -1) return;
    setState((prev) =>
      reduceDemoTimeline(prev, { type: "SELECT_SCENE", sceneIndex: idx })
    );
  }, []);

  const pause = useCallback(() => {
    setState((prev) => reduceDemoTimeline(prev, { type: "PAUSE" }));
  }, []);

  const resume = useCallback(() => {
    setState((prev) => reduceDemoTimeline(prev, { type: "RESUME" }));
  }, []);

  const togglePlay = useCallback(() => {
    setState((prev) =>
      reduceDemoTimeline(prev, {
        type: prev.isAutoPlaying && !prev.isUserPaused ? "PAUSE" : "RESUME",
      })
    );
  }, []);

  const restart = useCallback(() => {
    setState((prev) => reduceDemoTimeline(prev, { type: "RESTART" }));
  }, []);

  return {
    sceneIndex: state.sceneIndex,
    activeScene,
    isAutoPlaying,
    isPaused: !isAutoPlaying,
    runNonce: state.runNonce,
    timerNonce: state.timerNonce,
    selectScene,
    pause,
    resume,
    togglePlay,
    restart,
  };
}
