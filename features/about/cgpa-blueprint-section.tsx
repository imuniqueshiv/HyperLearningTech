"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Target, TrendingUp } from "lucide-react";

export function CgpaBlueprintSection() {
  const [totalSemesters, setTotalSemesters] = useState(8);
  const [completedSemesters, setCompletedSemesters] = useState(4);
  const [currentCgpa, setCurrentCgpa] = useState(7.4);
  const [targetCgpa, setTargetCgpa] = useState(8.1);

  const calculation = useMemo(() => {
    const remaining = Math.max(1, totalSemesters - completedSemesters);
    const totalPointsNeeded = targetCgpa * totalSemesters;
    const currentPoints = currentCgpa * completedSemesters;
    const requiredSgpa = (totalPointsNeeded - currentPoints) / remaining;
    const clampedRequired = Math.max(0, requiredSgpa);
    const delta = targetCgpa - currentCgpa;

    let feasibilityLabel = "Achievable pace on 10-point scale";
    let statusTone =
      "border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-700 dark:text-emerald-400";

    if (requiredSgpa > 10) {
      feasibilityLabel = "Above 10.0 SGPA cap — adjust target or horizon";
      statusTone =
        "border-amber-500/30 bg-amber-500/[0.08] text-amber-700 dark:text-amber-400";
    } else if (requiredSgpa >= 9.0) {
      feasibilityLabel = "Intensive pace (9.0+ SGPA across remaining terms)";
      statusTone =
        "border-[#263B63]/30 bg-[var(--landing-accent-subtle)] text-[var(--landing-accent)] dark:border-[#4B74C4]/40 dark:text-[#A9C2F2]";
    }

    const progressPct = Math.max(
      0,
      Math.min(100, (currentCgpa / Math.max(targetCgpa, 0.1)) * 100)
    );

    return {
      remaining,
      requiredSgpa: clampedRequired.toFixed(2),
      delta: delta >= 0 ? `+${delta.toFixed(2)}` : delta.toFixed(2),
      feasibilityLabel,
      statusTone,
      progressPct,
    };
  }, [totalSemesters, completedSemesters, currentCgpa, targetCgpa]);

  const handleCompletedChange = (val: number) => {
    const safeCompleted = Math.min(val, totalSemesters - 1);
    setCompletedSemesters(Math.max(1, safeCompleted));
  };

  return (
    <section className="border-t border-[var(--landing-border)] bg-[var(--landing-background)] py-12 sm:py-20 lg:py-24 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Explanatory Copy */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[-0.01em] text-[var(--landing-text-secondary)] sm:text-[12.5px]">
              <Calculator className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Academic Blueprint</span>
            </p>

            <h2 className="mt-2 text-[clamp(1.625rem,1.3rem+1.15vw,2.35rem)] font-[550] leading-[1.12] tracking-[-0.032em] text-[var(--landing-text-primary)] sm:mt-2.5">
              <span className="block text-[var(--landing-text-muted)]">
                Precision semester
              </span>
              <span className="block">goal planning.</span>
            </h2>

            <p className="mt-3 text-[14.5px] leading-[1.62] text-[var(--landing-text-secondary)] sm:text-[15.5px]">
              Turn vague grade targets into concrete per-semester numbers.
              Calculate the exact average SGPA needed across your remaining
              semesters based on standard 10-point weighted arithmetic.
            </p>

            <div className="mt-6 space-y-3 border-y border-[var(--landing-border)] py-4">
              <div className="flex items-start gap-3">
                <Target
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--landing-text-secondary)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[13.5px] font-medium text-[var(--landing-text-primary)]">
                    Exact Required SGPA
                  </p>
                  <p className="mt-0.5 text-[13px] text-[var(--landing-text-secondary)]">
                    Computes (Target × Total − Current × Completed) ÷ Remaining
                    semesters with real-time feasibility checks.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <TrendingUp
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--landing-text-secondary)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[13.5px] font-medium text-[var(--landing-text-primary)]">
                    Realistic Recovery Pacing
                  </p>
                  <p className="mt-0.5 text-[13px] text-[var(--landing-text-secondary)]">
                    Test different targets and graduation horizons before
                    committing your semester study plan.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/cgpa-calculator"
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#17181C] px-4 py-2.5 text-[13.5px] font-medium text-[#FAFAFB] transition-colors duration-200 hover:bg-[#263B63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:bg-[#F1F1F3] dark:text-[#08090A] dark:hover:bg-white dark:focus-visible:ring-white/40 sm:min-h-[42px] sm:px-5"
              >
                <span>Open Target CGPA Calculator</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Interactive Academic Planning Workbench */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)]">
              <div className="flex items-center justify-between border-b border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-4 py-2.5 sm:px-5">
                <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] font-medium text-[var(--landing-text-secondary)]">
                  /cgpa-calculator · INTERACTIVE PREVIEW
                </span>
                <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] text-[var(--landing-text-muted)]">
                  10.0 Scale
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-12 sm:p-6">
                {/* Sliders / Inputs */}
                <div className="space-y-4 sm:col-span-7">
                  <div>
                    <div className="flex items-center justify-between text-[12.5px]">
                      <label
                        htmlFor="about-current-cgpa"
                        className="font-medium text-[var(--landing-text-primary)]"
                      >
                        Current CGPA
                      </label>
                      <span className="font-[family-name:var(--font-geist-mono),monospace] font-semibold tabular-nums text-[var(--landing-text-primary)]">
                        {currentCgpa.toFixed(2)}
                      </span>
                    </div>
                    <input
                      id="about-current-cgpa"
                      type="range"
                      min="4"
                      max="9.8"
                      step="0.05"
                      value={currentCgpa}
                      onChange={(e) =>
                        setCurrentCgpa(parseFloat(e.target.value))
                      }
                      className="mt-2 h-1.5 w-full cursor-pointer accent-[#263B63] dark:accent-[#6B93DF]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[12.5px]">
                      <label
                        htmlFor="about-target-cgpa"
                        className="font-medium text-[var(--landing-text-primary)]"
                      >
                        Target CGPA
                      </label>
                      <span className="font-[family-name:var(--font-geist-mono),monospace] font-semibold tabular-nums text-[var(--landing-text-primary)]">
                        {targetCgpa.toFixed(2)}
                      </span>
                    </div>
                    <input
                      id="about-target-cgpa"
                      type="range"
                      min="5"
                      max="9.9"
                      step="0.05"
                      value={targetCgpa}
                      onChange={(e) =>
                        setTargetCgpa(parseFloat(e.target.value))
                      }
                      className="mt-2 h-1.5 w-full cursor-pointer accent-[#263B63] dark:accent-[#6B93DF]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <label
                        htmlFor="about-completed-sem"
                        className="block text-[11.5px] font-medium text-[var(--landing-text-muted)]"
                      >
                        Completed Semesters
                      </label>
                      <select
                        id="about-completed-sem"
                        value={completedSemesters}
                        onChange={(e) =>
                          handleCompletedChange(Number(e.target.value))
                        }
                        className="mt-1.5 h-9 w-full rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-2.5 text-[13px] font-medium text-[var(--landing-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40"
                      >
                        {Array.from(
                          { length: totalSemesters - 1 },
                          (_, i) => i + 1
                        ).map((sem) => (
                          <option key={sem} value={sem}>
                            Semester {sem}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="about-total-sem"
                        className="block text-[11.5px] font-medium text-[var(--landing-text-muted)]"
                      >
                        Program Length
                      </label>
                      <select
                        id="about-total-sem"
                        value={totalSemesters}
                        onChange={(e) => {
                          const nextTotal = Number(e.target.value);
                          setTotalSemesters(nextTotal);
                          if (completedSemesters >= nextTotal) {
                            setCompletedSemesters(nextTotal - 1);
                          }
                        }}
                        className="mt-1.5 h-9 w-full rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-2.5 text-[13px] font-medium text-[var(--landing-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40"
                      >
                        <option value={6}>6 Semesters</option>
                        <option value={8}>8 Semesters</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Output Summary Card */}
                <div className="flex flex-col justify-between rounded-[10px] border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] p-4 sm:col-span-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-[family-name:var(--font-geist-mono),monospace] text-[10.5px] uppercase tracking-[0.06em] text-[var(--landing-text-muted)]">
                        Required Avg SGPA
                      </span>
                      <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] font-medium text-[var(--landing-text-secondary)]">
                        {calculation.remaining} sem left
                      </span>
                    </div>

                    <div className="mt-2 flex items-baseline gap-2.5">
                      <span className="text-[36px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[var(--landing-text-primary)]">
                        {calculation.requiredSgpa}
                      </span>
                      <span className="font-[family-name:var(--font-geist-mono),monospace] text-[12px] font-medium text-[var(--landing-text-muted)]">
                        {calculation.delta} vs current
                      </span>
                    </div>

                    {/* Progress Track */}
                    <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--landing-border)]">
                      <div
                        className="h-full rounded-full bg-[#263B63] transition-all duration-200 dark:bg-[#6B93DF]"
                        style={{ width: `${calculation.progressPct}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] text-[var(--landing-text-muted)]">
                      Current progress toward {targetCgpa.toFixed(2)} CGPA
                      target
                    </p>
                  </div>

                  <div
                    className={`mt-4 rounded-lg border px-2.5 py-2 text-[11.5px] font-medium leading-snug ${calculation.statusTone}`}
                  >
                    {calculation.feasibilityLabel}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
