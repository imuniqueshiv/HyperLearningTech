"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import {
  BINARY_SEARCH_CODE,
  BINARY_SEARCH_DATASETS,
  buildBinarySearchTrace,
} from "../demo-data";

interface AlgorithmSceneProps {
  isAutoPlaying: boolean;
  isVisible: boolean;
  reducedMotion: boolean;
  runNonce?: number;
}

export function AlgorithmScene({
  isAutoPlaying,
  isVisible,
  reducedMotion,
}: Omit<AlgorithmSceneProps, "runNonce">) {
  const [datasetIndex, setDatasetIndex] = useState(0);
  const dataset = BINARY_SEARCH_DATASETS[datasetIndex] ?? BINARY_SEARCH_DATASETS[0];

  const trace = useMemo(
    () => buildBinarySearchTrace(dataset.array, dataset.target),
    [dataset]
  );

  // Start immediately on step 1 (first active comparison) so the workspace looks alive at t=0.
  const [stepIdx, setStepIdx] = useState(() => Math.min(1, trace.length - 1));
  const [hasUserStepped, setHasUserStepped] = useState(false);
  const [showMobileDetails, setShowMobileDetails] = useState(false);

  useEffect(() => {
    if (!isAutoPlaying || !isVisible || reducedMotion) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % trace.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isVisible, reducedMotion, trace.length]);

  const effectiveStepIdx =
    reducedMotion && !hasUserStepped
      ? Math.max(0, trace.length - 1)
      : Math.min(stepIdx, trace.length - 1);
  const step = trace[effectiveStepIdx] ?? trace[0];
  const eliminated = new Set(step.eliminatedIndices);

  const selectDataset = (idx: number) => {
    setHasUserStepped(true);
    setDatasetIndex(idx);
    const nextTrace = buildBinarySearchTrace(
      BINARY_SEARCH_DATASETS[idx].array,
      BINARY_SEARCH_DATASETS[idx].target
    );
    setStepIdx(
      reducedMotion ? Math.max(0, nextTrace.length - 1) : Math.min(1, nextTrace.length - 1)
    );
  };

  const handleStep = (delta: number) => {
    setHasUserStepped(true);
    setStepIdx((prev) => {
      const base = reducedMotion && !hasUserStepped ? trace.length - 1 : prev;
      const next = base + delta;
      if (next < 0) return trace.length - 1;
      if (next >= trace.length) return 0;
      return next;
    });
  };

  return (
    <div className="grid h-full min-h-0 grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-[1.55fr_1fr]">
      {/* Primary Pane: Array Visualization + Source Trace */}
      <div className="flex min-w-0 flex-col gap-2.5 sm:gap-3">
        {/* Controls & Target Presets */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-elevated)]/65 px-2.5 py-2 sm:px-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--hero-text-muted)]">
              Target
            </span>
            {BINARY_SEARCH_DATASETS.map((item, idx) => {
              const active = idx === datasetIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectDataset(idx)}
                  aria-pressed={active}
                  aria-label={`Search ${item.label}`}
                  className={`rounded-md border px-2 py-1 font-mono text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent-ring)] ${
                    active
                      ? "border-[var(--hero-accent-ring)] bg-[var(--hero-accent-subtle)] text-[var(--hero-text-primary)]"
                      : "border-transparent text-[var(--hero-text-secondary)] hover:border-[var(--hero-border)] hover:bg-[var(--hero-surface)]"
                  }`}
                >
                  <span className="sm:hidden">{item.target}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous algorithm step"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] text-[var(--hero-text-secondary)] transition-colors hover:text-[var(--hero-text-primary)]"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="min-w-[46px] text-center font-mono text-[10.5px] tabular-nums text-[var(--hero-text-muted)]">
              {step.stepIndex + 1}/{trace.length}
            </span>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next algorithm step"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] text-[var(--hero-text-secondary)] transition-colors hover:text-[var(--hero-text-primary)]"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setHasUserStepped(true);
                setStepIdx(0);
              }}
              aria-label="Reset algorithm trace"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] text-[var(--hero-text-secondary)] transition-colors hover:text-[var(--hero-text-primary)]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Sorted Array Cells */}
        <div className="rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] p-2.5 sm:p-3.5">
          <div className="mb-2.5 flex items-center justify-between text-[11px]">
            <span className="font-medium text-[var(--hero-text-secondary)]">
              Sorted Array{" "}
              <span className="font-mono text-[var(--hero-text-muted)]">
                (n = {dataset.array.length})
              </span>
            </span>
            <span className="font-mono text-[11px] text-[var(--hero-text-muted)]">
              Window [{step.low}..{step.high}]
            </span>
          </div>

          <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
            {dataset.array.map((value, idx) => {
              const isMid = step.mid === idx;
              const isFound = step.foundIndex === idx;
              const isEliminated = eliminated.has(idx);
              const inWindow = idx >= step.low && idx <= step.high;
              const pointerTags: string[] = [];
              if (step.low === idx) pointerTags.push("L");
              if (step.mid === idx) pointerTags.push("M");
              if (step.high === idx) pointerTags.push("H");

              return (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <span className="font-mono text-[9.5px] tabular-nums text-[var(--hero-text-muted)]">
                    {idx}
                  </span>
                  <div
                    className={`flex h-9 w-full items-center justify-center rounded-md border font-mono text-[12.5px] font-semibold tabular-nums transition-all duration-300 ${
                      isFound
                        ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-600 dark:border-emerald-400/50 dark:bg-emerald-500/15 dark:text-emerald-300"
                        : isMid
                          ? "border-[#4B74C4] bg-[var(--hero-accent-subtle)] text-[var(--hero-text-primary)] shadow-[0_0_0_1px_var(--hero-accent-ring)]"
                          : isEliminated
                            ? "border-[var(--hero-border-subtle)] bg-transparent text-[var(--hero-text-muted)] opacity-35"
                            : inWindow
                              ? "border-[var(--hero-border)] bg-[var(--hero-surface-elevated)] text-[var(--hero-text-primary)]"
                              : "border-[var(--hero-border-subtle)] bg-[var(--hero-surface)] text-[var(--hero-text-secondary)] opacity-60"
                    }`}
                  >
                    {value}
                  </div>
                  <div className="flex h-4 items-center gap-0.5">
                    {pointerTags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded px-1 font-mono text-[9px] font-semibold ${
                          tag === "M"
                            ? "bg-[var(--hero-accent)] text-[#F1F1F3]"
                            : "bg-[var(--hero-surface-elevated)] text-[var(--hero-text-secondary)]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Execution Summary Strip + Collapsible Secondary Details */}
        <div className="rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] px-3 py-2.5 lg:hidden">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium text-[var(--hero-text-primary)]">
              {step.comparison}
            </span>
            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${
                step.status === "found"
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                  : "bg-[var(--hero-accent-subtle)] text-[var(--hero-accent)] dark:text-[#C8D6F0]"
              }`}
            >
              {step.status === "found"
                ? `Found @ ${step.foundIndex}`
                : "Halving Range"}
            </span>
          </div>
          <p className="mt-1 text-[12px] leading-[1.45] text-[var(--hero-text-secondary)]">
            {step.operation}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowMobileDetails((prev) => !prev)}
          aria-expanded={showMobileDetails}
          aria-controls="alg-mobile-details"
          className="flex min-h-[38px] w-full items-center justify-between rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] px-3 py-2 text-left text-[12px] font-medium text-[var(--hero-text-primary)] lg:hidden"
        >
          <span>Code trace &amp; complexity</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-[var(--hero-text-muted)] transition-transform duration-200 ${
              showMobileDetails ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {/* Syntax-Highlighted Source Code */}
        <div
          id="alg-mobile-details"
          className={`${
            showMobileDetails ? "block" : "hidden"
          } flex-1 overflow-hidden rounded-lg border border-[var(--hero-border)] bg-[var(--hero-code-bg)] lg:block`}
        >
          <div className="flex items-center justify-between border-b border-[var(--hero-border)] px-3 py-1.5">
            <span className="font-mono text-[10.5px] text-[var(--hero-text-muted)]">
              binary-search.ts
            </span>
            <span className="font-mono text-[10px] text-[var(--hero-text-muted)]">
              Line {step.activeLine}
            </span>
          </div>
          <pre className="overflow-x-auto px-2 py-2 font-mono text-[11px] leading-[1.6] sm:text-[11.5px]">
            <code>
              {BINARY_SEARCH_CODE.map((line, i) => {
                const lineNum = i + 1;
                const isActive = lineNum === step.activeLine;
                return (
                  <div
                    key={lineNum}
                    className={`flex items-center rounded px-2 transition-colors duration-200 ${
                      isActive
                        ? "bg-[var(--hero-highlight-row)] text-[var(--hero-text-primary)]"
                        : "text-[var(--hero-text-secondary)]"
                    }`}
                  >
                    <span
                      className={`mr-3 inline-block w-4 select-none text-right tabular-nums ${
                        isActive
                          ? "font-semibold text-[var(--hero-text-primary)]"
                          : "text-[var(--hero-text-muted)]"
                      }`}
                    >
                      {lineNum}
                    </span>
                    <span className="whitespace-pre">{line}</span>
                  </div>
                );
              })}
            </code>
          </pre>
        </div>
      </div>

      {/* Secondary Inspector Panel */}
      <aside
        aria-label="Algorithm state and complexity"
        className={`${
          showMobileDetails ? "flex" : "hidden"
        } min-w-0 flex-col justify-between gap-3 rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] p-3 sm:p-3.5 lg:flex`}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--hero-border)] pb-2">
            <span className="text-[11.5px] font-semibold text-[var(--hero-text-primary)]">
              Execution Inspector
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${
                step.status === "found"
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                  : "bg-[var(--hero-accent-subtle)] text-[var(--hero-accent)] dark:text-[#C8D6F0]"
              }`}
            >
              {step.status === "found" && (
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              )}
              {step.status === "found"
                ? `Found @ ${step.foundIndex}`
                : "Halving Range"}
            </span>
          </div>

          {/* Variables */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { name: "low", val: String(step.low) },
              { name: "high", val: String(step.high) },
              { name: "mid", val: step.mid !== null ? String(step.mid) : "—" },
              {
                name: "arr[mid]",
                val:
                  step.mid !== null
                    ? String(dataset.array[step.mid])
                    : "—",
              },
            ].map((v) => (
              <div
                key={v.name}
                className="rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] px-2.5 py-2"
              >
                <div className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--hero-text-muted)]">
                  {v.name}
                </div>
                <div className="mt-0.5 font-mono text-[13px] font-semibold tabular-nums text-[var(--hero-text-primary)]">
                  {v.val}
                </div>
              </div>
            ))}
          </div>

          {/* Current Operation */}
          <div className="rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] p-2.5">
            <div className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--hero-text-muted)]">
              Comparison & Transition
            </div>
            <div className="mt-1 font-mono text-[11.5px] font-medium text-[var(--hero-text-primary)]">
              {step.comparison}
            </div>
            <p className="mt-1 text-[11.5px] leading-[1.45] text-[var(--hero-text-secondary)]">
              {step.operation}
            </p>
          </div>
        </div>

        {/* Complexity */}
        <div className="rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] p-2.5">
          <div className="mb-1.5 font-mono text-[9.5px] uppercase tracking-wider text-[var(--hero-text-muted)]">
            Complexity Analysis
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11.5px]">
            <div>
              <span className="text-[var(--hero-text-muted)]">Time: </span>
              <span className="font-mono font-semibold text-[var(--hero-text-primary)]">
                O(log n)
              </span>
            </div>
            <div>
              <span className="text-[var(--hero-text-muted)]">Space: </span>
              <span className="font-mono font-semibold text-[var(--hero-text-primary)]">
                O(1)
              </span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
