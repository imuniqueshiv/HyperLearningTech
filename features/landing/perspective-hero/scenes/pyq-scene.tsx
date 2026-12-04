"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, FileText } from "lucide-react";
import { VERIFIED_PYQS } from "../demo-data";

const EXAM_FILTERS = [
  "All",
  "December 2024",
  "June 2024",
  "December 2023",
] as const;

export function PyqScene() {
  const [examFilter, setExamFilter] =
    useState<(typeof EXAM_FILTERS)[number]>("All");
  const [selectedId, setSelectedId] = useState(VERIFIED_PYQS[0].id);
  const [showMobileOutline, setShowMobileOutline] = useState(false);

  const visibleItems =
    examFilter === "All"
      ? VERIFIED_PYQS
      : VERIFIED_PYQS.filter((q) => q.exam === examFilter);

  const selected =
    visibleItems.find((item) => item.id === selectedId) ??
    visibleItems[0] ??
    VERIFIED_PYQS[0];

  return (
    <div className="grid h-full min-h-0 grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-[1.45fr_1fr]">
      {/* Primary Pane: Verified PYQ Browser */}
      <div className="flex min-w-0 flex-col gap-2.5 sm:gap-3">
        <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-elevated)]/65 px-2.5 py-2 sm:px-3">
          <div className="flex min-w-0 flex-nowrap items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap">
            {EXAM_FILTERS.map((filter) => {
              const active = filter === examFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setExamFilter(filter);
                  }}
                  aria-pressed={active}
                  className={`shrink-0 whitespace-nowrap rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? "border-[var(--hero-accent-ring)] bg-[var(--hero-accent-subtle)] text-[var(--hero-text-primary)]"
                      : "border-transparent text-[var(--hero-text-secondary)] hover:border-[var(--hero-border)] hover:bg-[var(--hero-surface)]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
          <span className="shrink-0 font-mono text-[10px] text-[var(--hero-text-muted)]">
            RGPV AL-303
          </span>
        </div>

        <div className="flex-1 space-y-2 lg:overflow-y-auto">
          {visibleItems.map((item) => {
            const isSelected = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                }}
                aria-pressed={isSelected}
                className={`flex w-full flex-col gap-1.5 rounded-lg border p-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent-ring)] sm:p-3 ${
                  isSelected
                    ? "border-[var(--hero-accent-ring)] bg-[var(--hero-highlight-row)]"
                    : "border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] hover:bg-[var(--hero-surface)]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FileText
                      className="h-3.5 w-3.5 text-[var(--hero-text-muted)]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] font-semibold text-[var(--hero-text-primary)]">
                      {item.exam} · {item.questionRef}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded border border-[var(--hero-border)] bg-[var(--hero-surface)] px-1.5 py-0.5 font-mono text-[9.5px] text-[var(--hero-text-secondary)]">
                      {item.unit}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--hero-text-muted)]">
                      {item.topic}
                    </span>
                  </div>
                </div>
                <p
                  className={`text-[12px] leading-[1.45] text-[var(--hero-text-secondary)] ${
                    isSelected ? "" : "line-clamp-2 lg:line-clamp-none"
                  }`}
                >
                  {item.questionText}
                </p>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowMobileOutline((prev) => !prev)}
          aria-expanded={showMobileOutline}
          aria-controls="pyq-mobile-outline"
          className="flex min-h-[38px] w-full items-center justify-between rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] px-3 py-2 text-left text-[12px] font-medium text-[var(--hero-text-primary)] lg:hidden"
        >
          <span>Answer outline &amp; paper link ({selected.marks})</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-[var(--hero-text-muted)] transition-transform duration-200 ${
              showMobileOutline ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Secondary Inspector: Answer Structure & Paper Link */}
      <aside
        id="pyq-mobile-outline"
        aria-label="PYQ answer structure"
        className={`${
          showMobileOutline ? "flex" : "hidden"
        } min-w-0 flex-col justify-between gap-3 rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] p-3 sm:p-3.5 lg:flex`}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--hero-border)] pb-2">
            <span className="text-[11.5px] font-semibold text-[var(--hero-text-primary)]">
              Solution Blueprint
            </span>
            <span className="font-mono text-[10px] text-[var(--hero-text-muted)]">
              {selected.marks}
            </span>
          </div>

          <div className="hidden rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] p-2.5 lg:block">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--hero-text-muted)]">
              {selected.exam} · {selected.unit}
            </div>
            <p className="mt-1 text-[11.5px] font-medium leading-[1.45] text-[var(--hero-text-primary)]">
              {selected.questionText}
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--hero-text-muted)]">
              Key Scoring Points
            </div>
            {selected.answerOutline.map((point, idx) => (
              <div
                key={point}
                className="flex items-start gap-2 rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] px-2.5 py-2 text-[11px] leading-[1.45] text-[var(--hero-text-secondary)]"
              >
                <span className="font-mono text-[10px] font-semibold text-[var(--hero-text-muted)]">
                  0{idx + 1}
                </span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        <Link
          href={selected.href}
          className="inline-flex items-center justify-between rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] px-3 py-2 text-[11.5px] font-medium text-[var(--hero-text-primary)] transition-colors hover:border-[var(--hero-accent-ring)]"
        >
          <span>View {selected.exam} Paper</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </aside>
    </div>
  );
}
