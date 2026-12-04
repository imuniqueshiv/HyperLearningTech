"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
} from "lucide-react";
import { LAB_MODELS } from "../../scientific-models";
import {
  ScientificCanvas,
  type CanvasActions,
  type ModelTransitionPhase,
} from "./scientific-canvas";

interface ScientificSceneProps {
  isAutoPlaying: boolean;
  isVisible: boolean;
  reducedMotion: boolean;
}

const VIEWPORT_BTN =
  "inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-[#111319]/90 text-slate-200 transition-colors hover:border-white/30 hover:bg-[#1b1f2a] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 disabled:opacity-40";

export function ScientificScene({
  isAutoPlaying,
  isVisible,
  reducedMotion,
}: ScientificSceneProps) {
  // targetIndex tracks requested subject; displayIndex strictly mirrors visible WebGL mesh.
  const [targetIndex, setTargetIndex] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [phase, setPhase] = useState<ModelTransitionPhase>("ACTIVE");
  const [selectedPart, setSelectedPart] = useState(0);
  const [mode, setMode] = useState<string>(LAB_MODELS[0].defaultMode);
  const [modeNonce, setModeNonce] = useState(0);
  const [modelDwellNonce, setModelDwellNonce] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">(
    "loading"
  );
  const [attempt, setAttempt] = useState(0);
  const [showMobileProperties, setShowMobileProperties] = useState(false);
  const actionsRef = useRef<CanvasActions | null>(null);

  useEffect(() => {
    if (!isAutoPlaying || !isVisible || reducedMotion) return;
    const timer = window.setInterval(() => {
      setTargetIndex((prev) => (prev + 1) % LAB_MODELS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isVisible, reducedMotion, modelDwellNonce]);

  // Synchronized swap callback triggered by WebGL only once outgoing model has exited
  const handleModelInstalled = useCallback((installedIndex: number) => {
    setDisplayIndex(installedIndex);
    setSelectedPart(0);
    setMode(LAB_MODELS[installedIndex]?.defaultMode ?? "default");
    setModeNonce(0);
  }, []);

  const model = LAB_MODELS[displayIndex] ?? LAB_MODELS[0];
  const isTransitioning = targetIndex !== displayIndex || phase === "EXITING";

  const handleSelectModel = (idx: number) => {
    setTargetIndex(idx);
    setModelDwellNonce((n) => n + 1);
    if (!reducedMotion) setPlaying(true);
    if (status === "fallback") {
      handleModelInstalled(idx);
    }
  };

  return (
    <div className="grid h-full min-h-0 grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-[1.55fr_1fr]">
      {/* Primary Pane: Model Selector + WebGL Viewport */}
      <div className="flex min-w-0 flex-col gap-2 sm:gap-2.5">
        <div
          className="flex flex-nowrap gap-1 overflow-x-auto rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-elevated)]/65 p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap"
          role="group"
          aria-label="Scientific models"
        >
          {LAB_MODELS.map((m, idx) => {
            const active = idx === targetIndex;
            return (
              <button
                key={m.subject}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectModel(idx)}
                className={`shrink-0 whitespace-nowrap rounded-md border px-2 py-1 text-[10.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent-ring)] ${
                  active
                    ? "border-[var(--hero-accent-ring)] bg-[var(--hero-accent-subtle)] text-[var(--hero-text-primary)]"
                    : "border-transparent text-[var(--hero-text-secondary)] hover:border-[var(--hero-border)] hover:bg-[var(--hero-surface)]"
                }`}
              >
                {m.subject}
              </button>
            );
          })}
        </div>

        {/* 3D Instrument Viewport */}
        <div className="relative h-[240px] min-[390px]:h-[260px] overflow-hidden rounded-lg border border-[var(--hero-border)] bg-[#0c0e13] sm:h-auto sm:min-h-[260px] lg:min-h-[225px] lg:flex-1">
          {status !== "fallback" && (
            <ScientificCanvas
              targetIndex={targetIndex}
              selectedPart={selectedPart}
              mode={mode}
              modeNonce={modeNonce}
              playing={playing && !reducedMotion}
              isVisible={isVisible}
              reducedMotion={reducedMotion}
              attempt={attempt}
              actionsRef={actionsRef}
              onSelectPart={setSelectedPart}
              onModelInstalled={handleModelInstalled}
              onPhaseChange={setPhase}
              onStatusChange={setStatus}
            />
          )}

          {/* Synchronized Figure, Title & Formula Overlay (locked to displayIndex) */}
          <div
            className={`pointer-events-none absolute inset-x-3 top-2.5 transition-opacity duration-200 ${
              phase === "EXITING" ? "opacity-45" : "opacity-100"
            }`}
          >
            <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-slate-400">
              Fig. {String(displayIndex + 1).padStart(2, "0")} / {model.figure}
            </p>
            <h3 className="mt-0.5 text-[14px] font-semibold tracking-tight text-slate-100 sm:text-[15px]">
              {model.title}
            </h3>
            <p className="mt-0.5 font-mono text-[10px] text-slate-300/85">
              {model.formula}
            </p>
          </div>

          {status !== "ready" && (
            <div
              className="absolute inset-x-4 bottom-12 top-16 grid place-content-center text-center text-xs text-slate-300"
              role="status"
            >
              {status === "loading" ? (
                "Initializing 3D scientific engine…"
              ) : (
                <div>
                  <p>WebGL viewport unavailable on this device.</p>
                  <p className="mt-1 text-slate-400">
                    Reviewing schematic parameters in the inspector panel.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("loading");
                      setAttempt((a) => a + 1);
                    }}
                    className={`${VIEWPORT_BTN} mt-2.5 w-auto px-3 text-[11px]`}
                  >
                    Retry 3D
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Mode Pills & Viewport Controls */}
          <div className="absolute inset-x-2.5 bottom-2.5 flex flex-wrap items-center justify-between gap-2">
            <div
              className="flex flex-wrap gap-1"
              role="group"
              aria-label="Model visualization mode"
            >
              {model.modes.map((opt) => {
                const active = opt.id === mode;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={isTransitioning}
                    aria-pressed={active}
                    onClick={() => {
                      setMode(opt.id);
                      setModeNonce((n) => n + 1);
                    }}
                    className={`rounded border px-2 py-0.5 text-[10px] font-medium transition-colors disabled:opacity-50 ${
                      active
                        ? "border-white/35 bg-white/15 text-white"
                        : "border-white/10 bg-[#111319]/85 text-slate-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div
              className="flex items-center gap-1"
              role="group"
              aria-label="3D camera controls"
            >
              <button
                type="button"
                className={VIEWPORT_BTN}
                disabled={status !== "ready"}
                aria-label="Rotate model left"
                onClick={() => {
                  actionsRef.current?.turn(-1);
                }}
              >
                <ArrowLeft className="h-3 w-3" />
              </button>
              <button
                type="button"
                className={VIEWPORT_BTN}
                disabled={status !== "ready"}
                aria-label="Rotate model right"
                onClick={() => {
                  actionsRef.current?.turn(1);
                }}
              >
                <ArrowRight className="h-3 w-3" />
              </button>
              <button
                type="button"
                className={VIEWPORT_BTN}
                disabled={status !== "ready"}
                aria-label="Zoom out"
                onClick={() => {
                  actionsRef.current?.zoom(1.16);
                }}
              >
                <Minus className="h-3 w-3" />
              </button>
              <button
                type="button"
                className={VIEWPORT_BTN}
                disabled={status !== "ready"}
                aria-label="Zoom in"
                onClick={() => {
                  actionsRef.current?.zoom(0.86);
                }}
              >
                <Plus className="h-3 w-3" />
              </button>
              <button
                type="button"
                className={VIEWPORT_BTN}
                disabled={status !== "ready" || reducedMotion}
                aria-label={
                  playing && !reducedMotion
                    ? "Pause 3D simulation"
                    : "Play 3D simulation"
                }
                onClick={() => {
                  setPlaying((p) => !p);
                }}
              >
                {playing && !reducedMotion ? (
                  <Pause className="h-3 w-3" />
                ) : (
                  <Play className="h-3 w-3" />
                )}
              </button>
              <button
                type="button"
                className={VIEWPORT_BTN}
                disabled={status !== "ready"}
                aria-label="Reset camera view"
                onClick={() => {
                  actionsRef.current?.reset();
                }}
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowMobileProperties((prev) => !prev)}
          aria-expanded={showMobileProperties}
          aria-controls="sci-mobile-properties"
          className="flex min-h-[38px] w-full items-center justify-between rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] px-3 py-2 text-left text-[12px] font-medium text-[var(--hero-text-primary)] lg:hidden"
        >
          <span>Scientific properties &amp; components</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-[var(--hero-text-muted)] transition-transform duration-200 ${
              showMobileProperties ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Secondary Inspector: Scientific Properties & Part Breakdown (synced to displayIndex) */}
      <aside
        id="sci-mobile-properties"
        aria-label="Scientific model properties"
        className={`${
          showMobileProperties ? "flex" : "hidden"
        } min-w-0 flex-col justify-between gap-3 rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] p-3 sm:p-3.5 lg:flex`}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--hero-border)] pb-2">
            <span className="text-[11.5px] font-semibold text-[var(--hero-text-primary)]">
              Scientific Properties
            </span>
            <span className="font-mono text-[10px] text-[var(--hero-text-muted)]">
              {model.subject}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {model.facts.map(([label, value]) => (
              <div
                key={label}
                className="rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] p-2"
              >
                <div className="truncate font-mono text-[9px] uppercase tracking-wider text-[var(--hero-text-muted)]">
                  {label}
                </div>
                <div className="mt-0.5 truncate text-[11px] font-semibold tabular-nums text-[var(--hero-text-primary)]">
                  {value}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-1.5">
            <div className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--hero-text-muted)]">
              Inspect Components
            </div>
            <div className="flex flex-wrap gap-1">
              {model.parts.map(([label], idx) => {
                const active = idx === selectedPart;
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={isTransitioning}
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedPart(idx);
                    }}
                    className={`rounded border px-2 py-1 text-[10.5px] font-medium transition-colors disabled:opacity-50 ${
                      active
                        ? "border-[var(--hero-accent-ring)] bg-[var(--hero-accent-subtle)] text-[var(--hero-text-primary)]"
                        : "border-[var(--hero-border)] bg-[var(--hero-surface)] text-[var(--hero-text-secondary)] hover:text-[var(--hero-text-primary)]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] p-2.5">
            <p className="text-[11.5px] leading-[1.5] text-[var(--hero-text-primary)]">
              {(model.parts[selectedPart] ?? model.parts[0])[1]}
            </p>
          </div>
        </div>

        <p className="text-[10.5px] leading-[1.45] text-[var(--hero-text-muted)]">
          {model.note}
        </p>
      </aside>
    </div>
  );
}
