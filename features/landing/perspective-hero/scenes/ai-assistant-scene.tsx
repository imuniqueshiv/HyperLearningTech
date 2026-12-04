"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { AI_DEMO_PROMPT } from "../demo-data";

interface AiAssistantSceneProps {
  isAutoPlaying: boolean;
  isVisible: boolean;
  reducedMotion: boolean;
}

export function AiAssistantScene({
  isAutoPlaying,
  isVisible,
  reducedMotion,
}: AiAssistantSceneProps) {
  const totalSteps = AI_DEMO_PROMPT.steps.length;
  const [visibleCount, setVisibleCount] = useState(2);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showMobileDetails, setShowMobileDetails] = useState(false);

  useEffect(() => {
    if (!isAutoPlaying || !isVisible || reducedMotion) return;
    const timer = window.setInterval(() => {
      setVisibleCount((prev) => (prev >= totalSteps ? 1 : prev + 1));
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isVisible, reducedMotion, totalSteps]);

  const effectiveVisibleCount =
    reducedMotion && !hasInteracted ? totalSteps : visibleCount;

  const activeStep =
    AI_DEMO_PROMPT.steps[Math.max(0, effectiveVisibleCount - 1)] ??
    AI_DEMO_PROMPT.steps[0];

  return (
    <div className="grid h-full min-h-0 grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-[1.55fr_1fr]">
      {/* Primary Pane: Question + Progressive Explanation */}
      <div className="flex min-w-0 flex-col gap-2.5 sm:gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-elevated)]/65 px-2.5 py-2 sm:px-3">
          <div className="flex items-center gap-2">
            <Sparkles
              className="h-3.5 w-3.5 text-[var(--hero-accent)] dark:text-[#9BB8EC]"
              aria-hidden="true"
            />
            <span className="text-[11.5px] font-semibold text-[var(--hero-text-primary)]">
              AI Explanation Preview
            </span>
            <span className="rounded border border-[var(--hero-border)] bg-[var(--hero-surface)] px-1.5 py-0.5 font-mono text-[9.5px] text-[var(--hero-text-muted)]">
              Offline Demo
            </span>
          </div>

          <div className="flex items-center gap-1">
            {AI_DEMO_PROMPT.steps.map((step, idx) => {
              const active = idx < effectiveVisibleCount;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    setHasInteracted(true);
                    setVisibleCount(idx + 1);
                  }}
                  aria-label={`Show up to step ${idx + 1}`}
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium transition-colors ${
                    active
                      ? "bg-[var(--hero-accent-subtle)] text-[var(--hero-text-primary)]"
                      : "text-[var(--hero-text-muted)] hover:bg-[var(--hero-surface)]"
                  }`}
                >
                  0{idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Student Prompt */}
        <div className="rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-elevated)] px-3.5 py-2.5">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--hero-text-muted)]">
            <span>Student Prompt · {AI_DEMO_PROMPT.subjectCode}</span>
            <span>{AI_DEMO_PROMPT.unitLabel}</span>
          </div>
          <p className="mt-1 text-[13px] font-medium leading-[1.45] text-[var(--hero-text-primary)]">
            &ldquo;{AI_DEMO_PROMPT.question}&rdquo;
          </p>
        </div>

        {/* Step-by-step Answer (mobile shows current step cleanly; expands for all + rubric) */}
        <div className="space-y-2 rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] p-2.5 lg:hidden">
          <div className="rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-[12.5px] font-semibold text-[var(--hero-text-primary)]">
                {activeStep.heading}
              </h4>
              <span className="font-mono text-[10px] text-[var(--hero-text-muted)]">
                Step {effectiveVisibleCount}/{totalSteps}
              </span>
            </div>
            <p className="mt-1 text-[12px] leading-[1.5] text-[var(--hero-text-secondary)]">
              {activeStep.body}
            </p>
            {activeStep.formula && (
              <div className="mt-2 rounded border border-[var(--hero-border)] bg-[var(--hero-code-bg)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--hero-text-primary)]">
                {activeStep.formula}
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowMobileDetails((prev) => !prev)}
          aria-expanded={showMobileDetails}
          aria-controls="ai-mobile-details"
          className="flex min-h-[38px] w-full items-center justify-between rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] px-3 py-2 text-left text-[12px] font-medium text-[var(--hero-text-primary)] lg:hidden"
        >
          <span>Full answer steps &amp; rubric</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-[var(--hero-text-muted)] transition-transform duration-200 ${
              showMobileDetails ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        <div
          id="ai-mobile-details"
          className={`${
            showMobileDetails ? "block" : "hidden"
          } flex-1 space-y-2 rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] p-2.5 sm:p-3 lg:block lg:overflow-y-auto`}
        >
          {AI_DEMO_PROMPT.steps.map((step, idx) => {
            const revealed = idx < effectiveVisibleCount;
            if (!revealed) return null;
            return (
              <div
                key={step.id}
                className="rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] px-3 py-2.5 transition-opacity duration-300"
              >
                <h4 className="text-[12px] font-semibold text-[var(--hero-text-primary)]">
                  {step.heading}
                </h4>
                <p className="mt-1 text-[11.5px] leading-[1.5] text-[var(--hero-text-secondary)]">
                  {step.body}
                </p>
                {step.formula && (
                  <div className="mt-2 rounded border border-[var(--hero-border)] bg-[var(--hero-code-bg)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--hero-text-primary)]">
                    {step.formula}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Secondary Inspector: Exam Rubric & Route */}
      <aside
        aria-label="Exam answer rubric"
        className={`${
          showMobileDetails ? "flex" : "hidden"
        } min-w-0 flex-col justify-between gap-3 rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] p-3 sm:p-3.5 lg:flex`}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--hero-border)] pb-2">
            <span className="text-[11.5px] font-semibold text-[var(--hero-text-primary)]">
              Answer Structure
            </span>
            <span className="font-mono text-[10px] text-[var(--hero-text-muted)]">
              7 Marks
            </span>
          </div>

          <ul className="space-y-2">
            {AI_DEMO_PROMPT.checklist.map((item, idx) => {
              const done = idx < effectiveVisibleCount;
              return (
                <li
                  key={item}
                  className={`flex items-start gap-2 rounded-md border px-2.5 py-2 text-[11.5px] leading-[1.4] transition-colors ${
                    done
                      ? "border-[var(--hero-border)] bg-[var(--hero-surface)] text-[var(--hero-text-primary)]"
                      : "border-transparent text-[var(--hero-text-muted)] opacity-60"
                  }`}
                >
                  <CheckCircle2
                    className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                      done
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-[var(--hero-text-muted)]"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="space-y-2 rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] p-2.5">
          <p className="text-[11px] leading-[1.45] text-[var(--hero-text-secondary)]">
            Sample output shown locally without consuming live API quota.
          </p>
          <Link
            href={AI_DEMO_PROMPT.href}
            className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[var(--hero-accent)] hover:underline dark:text-[#9BB8EC]"
          >
            Open AL-303 AI Workspace
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </div>
  );
}
