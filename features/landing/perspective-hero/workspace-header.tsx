"use client";

import { useEffect, useRef } from "react";
import {
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { HERO_SCENES } from "./demo-data";
import type { HeroSceneId, SceneDefinition } from "./types";

interface WorkspaceHeaderProps {
  activeScene: SceneDefinition;
  isAutoPlaying: boolean;
  isInspecting: boolean;
  onSelectScene: (id: HeroSceneId) => void;
  onTogglePlay: () => void;
  onRestart: () => void;
  onToggleInspect: () => void;
}

export function WorkspaceHeader({
  activeScene,
  isAutoPlaying,
  isInspecting,
  onSelectScene,
  onTogglePlay,
  onRestart,
  onToggleInspect,
}: WorkspaceHeaderProps) {
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<
    Partial<Record<HeroSceneId, HTMLButtonElement | null>>
  >({});

  // Keep active tab visible within the scrollable tab bar without scrolling the page.
  useEffect(() => {
    const container = tabListRef.current;
    const activeTab = tabRefs.current[activeScene.id];
    if (!container || !activeTab) return;

    const tabLeft = activeTab.offsetLeft;
    const tabRight = tabLeft + activeTab.offsetWidth;
    const viewLeft = container.scrollLeft;
    const viewRight = viewLeft + container.clientWidth;

    if (tabLeft < viewLeft || tabRight > viewRight) {
      const targetLeft =
        tabLeft - container.clientWidth / 2 + activeTab.offsetWidth / 2;
      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    }
  }, [activeScene.id]);

  return (
    <div className="border-b border-[var(--hero-border)] bg-[var(--hero-surface)]">
      {/* Main Window & Breadcrumb Bar */}
      <div className="flex min-h-[42px] items-center justify-between gap-2 px-2.5 py-1.5 sm:min-h-[44px] sm:px-4">
        {/* Left: Minimal Window Marks + Academic Breadcrumb */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div
            className="hidden items-center gap-[5px] min-[360px]:flex sm:gap-[7px]"
            aria-hidden="true"
          >
            <span className="h-[9px] w-[9px] rounded-full bg-[#FF5F57] ring-1 ring-inset ring-black/15 dark:ring-white/10 sm:h-[11px] sm:w-[11px]" />
            <span className="h-[9px] w-[9px] rounded-full bg-[#FEBC2E] ring-1 ring-inset ring-black/15 dark:ring-white/10 sm:h-[11px] sm:w-[11px]" />
            <span className="h-[9px] w-[9px] rounded-full bg-[#28C840] ring-1 ring-inset ring-black/15 dark:ring-white/10 sm:h-[11px] sm:w-[11px]" />
          </div>

          <nav
            aria-label="Academic workspace path"
            className="flex min-w-0 items-center gap-1 text-[11px] text-[var(--hero-text-muted)] sm:text-[11.5px]"
          >
            <span className="truncate font-medium text-[var(--hero-text-secondary)]">
              RGPV
            </span>
            <ChevronRight
              className="h-3 w-3 shrink-0 opacity-60"
              aria-hidden="true"
            />
            <span className="hidden truncate sm:inline">B.Tech</span>
            <ChevronRight
              className="hidden h-3 w-3 shrink-0 opacity-60 sm:inline"
              aria-hidden="true"
            />
            <span className="hidden truncate min-[420px]:inline">
              AI &amp; ML
            </span>
            <ChevronRight
              className="hidden h-3 w-3 shrink-0 opacity-60 min-[420px]:inline"
              aria-hidden="true"
            />
            <span className="truncate font-medium text-[var(--hero-text-primary)]">
              Data Structures
            </span>
            <ChevronRight
              className="hidden h-3 w-3 shrink-0 opacity-60 md:inline"
              aria-hidden="true"
            />
            <span className="hidden truncate font-mono text-[10.5px] text-[var(--hero-text-secondary)] md:inline">
              {activeScene.breadcrumbLeaf}
            </span>
          </nav>
        </div>

        {/* Right: Discreet Playback & Inspect Controls */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <span className="hidden items-center gap-1.5 rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] px-2 py-1 font-mono text-[10px] text-[var(--hero-text-secondary)] sm:inline-flex">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isAutoPlaying
                  ? "bg-emerald-500 dark:bg-emerald-400"
                  : "bg-[var(--hero-text-muted)]"
              }`}
              aria-hidden="true"
            />
            {isAutoPlaying ? "LIVE DEMO" : "PAUSED"}
          </span>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={
              isAutoPlaying ? "Pause demonstration" : "Resume demonstration"
            }
            title={
              isAutoPlaying ? "Pause demonstration" : "Resume demonstration"
            }
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] text-[11px] font-medium text-[var(--hero-text-secondary)] transition-colors hover:border-[var(--hero-accent-ring)] hover:text-[var(--hero-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent-ring)] sm:w-auto sm:gap-1.5 sm:px-2"
          >
            {isAutoPlaying ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span className="hidden sm:inline">Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span className="hidden sm:inline">Resume</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRestart}
            aria-label="Restart demonstration"
            title="Restart demonstration"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] text-[var(--hero-text-secondary)] transition-colors hover:border-[var(--hero-accent-ring)] hover:text-[var(--hero-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent-ring)]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleInspect}
            aria-pressed={isInspecting}
            className={`inline-flex h-7 items-center gap-1 rounded-md border px-2 text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent-ring)] sm:gap-1.5 sm:px-2.5 ${
              isInspecting
                ? "border-[var(--hero-accent-ring)] bg-[var(--hero-accent)] text-[#F1F1F3]"
                : "border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] text-[var(--hero-text-primary)] hover:border-[var(--hero-accent-ring)]"
            }`}
          >
            {isInspecting ? (
              <>
                <Minimize2 className="h-3 w-3" aria-hidden="true" />
                <span>3D View</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>Inspect</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Single Contained Horizontally Scrollable Scene Switcher */}
      <div
        ref={tabListRef}
        className="flex flex-nowrap items-center gap-1 overflow-x-auto border-t border-[var(--hero-border-subtle)] bg-[var(--hero-surface-subtle)] px-2.5 py-1.5 sm:px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label="Demonstration scenes"
      >
        {HERO_SCENES.map((scene) => {
          const active = scene.id === activeScene.id;
          return (
            <button
              key={scene.id}
              ref={(el) => {
                tabRefs.current[scene.id] = el;
              }}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectScene(scene.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent-ring)] ${
                active
                  ? "border-[var(--hero-accent-ring)] bg-[var(--hero-accent-subtle)] text-[var(--hero-text-primary)]"
                  : "border-transparent text-[var(--hero-text-muted)] hover:bg-[var(--hero-surface-elevated)] hover:text-[var(--hero-text-secondary)]"
              }`}
            >
              <span className="font-mono text-[9.5px] opacity-75">
                {scene.code}
              </span>
              <span>{scene.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
