"use client";

import dynamic from "next/dynamic";
import { WorkspaceHeader } from "./workspace-header";
import { WorkspaceSidebar } from "./workspace-sidebar";
import { AlgorithmScene } from "./scenes/algorithm-scene";
import { NotesScene } from "./scenes/notes-scene";
import { AiAssistantScene } from "./scenes/ai-assistant-scene";
import { PyqScene } from "./scenes/pyq-scene";
import type { HeroSceneId, SceneDefinition } from "./types";

const ScientificScene = dynamic(
  () =>
    import("./scenes/scientific-scene").then((mod) => mod.ScientificScene),
  {
    ssr: false,
    loading: () => (
      <div
        className="grid min-h-[340px] place-items-center rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] p-6 text-center font-mono text-xs text-[var(--hero-text-muted)]"
        role="status"
      >
        Loading 3D scientific engine…
      </div>
    ),
  }
);

interface LearningWorkspaceProps {
  activeScene: SceneDefinition;
  isAutoPlaying: boolean;
  isInspecting: boolean;
  isVisible: boolean;
  reducedMotion: boolean;
  runNonce: number;
  timerNonce: number;
  onSelectScene: (id: HeroSceneId) => void;
  onTogglePlay: () => void;
  onRestart: () => void;
  onToggleInspect: () => void;
}

export function LearningWorkspace({
  activeScene,
  isAutoPlaying,
  isInspecting,
  isVisible,
  reducedMotion,
  runNonce,
  timerNonce,
  onSelectScene,
  onTogglePlay,
  onRestart,
  onToggleInspect,
}: LearningWorkspaceProps) {
  return (
    <div
      className="relative flex w-full flex-col overflow-hidden rounded-[12px] border border-[var(--hero-border)] bg-[var(--hero-surface)] text-[var(--hero-text-primary)] shadow-[0_24px_70px_-16px_rgba(15,23,42,0.16),0_1px_0_rgba(255,255,255,0.8)_inset] dark:shadow-[0_32px_90px_-20px_rgba(0,0,0,0.88),0_0_0_1px_rgba(255,255,255,0.04)_inset,0_1px_0_rgba(255,255,255,0.08)_inset] sm:rounded-[14px]"
      aria-label="HyperLearningTech interactive learning workspace"
    >
      <WorkspaceHeader
        activeScene={activeScene}
        isAutoPlaying={isAutoPlaying}
        isInspecting={isInspecting}
        onSelectScene={onSelectScene}
        onTogglePlay={onTogglePlay}
        onRestart={onRestart}
        onToggleInspect={onToggleInspect}
      />

      <div className="flex min-h-0 flex-1 sm:min-h-[410px] md:min-h-[450px] lg:min-h-[480px]">
        <WorkspaceSidebar
          activeSceneId={activeScene.id}
          onSelectScene={onSelectScene}
        />

        <div className="flex min-w-0 flex-1 flex-col justify-between p-2.5 sm:p-4">
          {activeScene.id === "algorithm" && (
            <AlgorithmScene
              key={`alg-${runNonce}-${timerNonce}`}
              isAutoPlaying={isAutoPlaying}
              isVisible={isVisible}
              reducedMotion={reducedMotion}
            />
          )}
          {activeScene.id === "notes" && (
            <NotesScene
              key={`notes-${runNonce}-${timerNonce}`}
              isAutoPlaying={isAutoPlaying}
              isVisible={isVisible}
              reducedMotion={reducedMotion}
            />
          )}
          {activeScene.id === "ai" && (
            <AiAssistantScene
              key={`ai-${runNonce}-${timerNonce}`}
              isAutoPlaying={isAutoPlaying}
              isVisible={isVisible}
              reducedMotion={reducedMotion}
            />
          )}
          {activeScene.id === "scientific" && (
            <ScientificScene
              key={`sci-${runNonce}`}
              isAutoPlaying={isAutoPlaying}
              isVisible={isVisible}
              reducedMotion={reducedMotion}
            />
          )}
          {activeScene.id === "pyq" && (
            <PyqScene key={`pyq-${runNonce}-${timerNonce}`} />
          )}
        </div>
      </div>

      {/* Subtle scene progress strip on compositor */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full overflow-hidden bg-[var(--hero-border-subtle)]"
      >
        <div
          key={`${activeScene.id}-${runNonce}-${timerNonce}-${isAutoPlaying ? "run" : "stop"}`}
          className={`h-full w-full origin-left bg-[#3D60A6] dark:bg-[#4B74C4] ${
            isAutoPlaying && isVisible && !reducedMotion
              ? "hero-scene-progress"
              : "scale-x-100 opacity-35"
          }`}
          style={{
            animationDuration: `${activeScene.durationMs}ms`,
          }}
        />
      </div>
    </div>
  );
}
