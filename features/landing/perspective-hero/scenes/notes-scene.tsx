"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Check, ChevronDown } from "lucide-react";
import { STUDY_UNIT_DEMOS } from "../demo-data";

interface NotesSceneProps {
  isAutoPlaying: boolean;
  isVisible: boolean;
  reducedMotion: boolean;
}

export function NotesScene({
  isAutoPlaying,
  isVisible,
  reducedMotion,
}: NotesSceneProps) {
  const [unitIdx, setUnitIdx] = useState(0);
  const [activeNoteIdx, setActiveNoteIdx] = useState(0);
  const [showMobileConcepts, setShowMobileConcepts] = useState(false);

  useEffect(() => {
    if (!isAutoPlaying || !isVisible || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveNoteIdx((prev) => {
        const nextNote = prev + 1;
        if (nextNote < 4) return nextNote;
        setUnitIdx((u) => (u + 1) % STUDY_UNIT_DEMOS.length);
        return 0;
      });
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isVisible, reducedMotion]);

  const unit = STUDY_UNIT_DEMOS[unitIdx] ?? STUDY_UNIT_DEMOS[0];

  const handleUnitSelect = (idx: number) => {
    setUnitIdx(idx);
    setActiveNoteIdx(0);
  };

  return (
    <div className="grid h-full min-h-0 grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-[1.55fr_1fr]">
      {/* Primary Pane: Syllabus & Topic Notes */}
      <div className="flex min-w-0 flex-col gap-2.5 sm:gap-3">
        {/* Unit Selector */}
        <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-elevated)]/65 px-2.5 py-2 sm:px-3">
          <div className="flex min-w-0 flex-nowrap items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap">
            {STUDY_UNIT_DEMOS.map((item, idx) => {
              const active = idx === unitIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleUnitSelect(idx)}
                  aria-pressed={active}
                  className={`shrink-0 whitespace-nowrap rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent-ring)] ${
                    active
                      ? "border-[var(--hero-accent-ring)] bg-[var(--hero-accent-subtle)] text-[var(--hero-text-primary)]"
                      : "border-transparent text-[var(--hero-text-secondary)] hover:border-[var(--hero-border)] hover:bg-[var(--hero-surface)]"
                  }`}
                >
                  {item.unitNumber} · {item.title.split(/[,\s]+/)[0]}
                </button>
              );
            })}
          </div>
          <span className="shrink-0 font-mono text-[10px] text-[var(--hero-text-muted)]">
            {unit.subjectCode} Syllabus
          </span>
        </div>

        {/* Unit Header & Equation */}
        <div className="rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] p-3 sm:p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--hero-text-muted)]">
                {unit.unitNumber} · {unit.weightage}
              </p>
              <h3 className="mt-1 text-[15px] font-semibold tracking-[-0.02em] text-[var(--hero-text-primary)] sm:text-[16px]">
                {unit.title}
              </h3>
              <p className="mt-0.5 text-[12px] text-[var(--hero-text-secondary)]">
                {unit.subtitle}
              </p>
            </div>
            <BookOpen
              className="h-4 w-4 shrink-0 text-[var(--hero-text-muted)]"
              aria-hidden="true"
            />
          </div>

          <div className="mt-3.5 rounded-md border border-[var(--hero-border)] bg-[var(--hero-code-bg)] px-3 py-2.5">
            <div className="font-mono text-[12px] font-medium text-[var(--hero-text-primary)]">
              {unit.keyEquation}
            </div>
            <div className="mt-1 text-[11px] text-[var(--hero-text-muted)]">
              {unit.equationCaption}
            </div>
          </div>
        </div>

        {/* Study Notes Bullets */}
        <div className="flex-1 rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] p-3 sm:p-3.5">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--hero-text-muted)]">
            Structured Topic Notes
          </div>
          <ul className="space-y-1.5">
            {unit.notes.map((note, idx) => {
              const highlighted = idx === activeNoteIdx;
              return (
                <li key={note}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveNoteIdx(idx);
                    }}
                    className={`flex w-full items-start gap-2.5 rounded-md border px-2.5 py-2 text-left text-[12px] leading-[1.45] transition-colors ${
                      highlighted
                        ? "border-[var(--hero-accent-ring)] bg-[var(--hero-highlight-row)] text-[var(--hero-text-primary)]"
                        : "border-transparent text-[var(--hero-text-secondary)] hover:bg-[var(--hero-surface)]"
                    }`}
                  >
                    <span
                      className={`mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${
                        highlighted
                          ? "border-[#4B74C4] bg-[var(--hero-accent)] text-[#F1F1F3]"
                          : "border-[var(--hero-border)] text-transparent"
                      }`}
                    >
                      <Check className="h-2 w-2" aria-hidden="true" />
                    </span>
                    <span>{note}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => setShowMobileConcepts((prev) => !prev)}
          aria-expanded={showMobileConcepts}
          aria-controls="notes-mobile-concepts"
          className="flex min-h-[38px] w-full items-center justify-between rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] px-3 py-2 text-left text-[12px] font-medium text-[var(--hero-text-primary)] lg:hidden"
        >
          <span>Core concepts &amp; exam papers</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-[var(--hero-text-muted)] transition-transform duration-200 ${
              showMobileConcepts ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Secondary Inspector: Key Concepts & Linked Resources */}
      <aside
        id="notes-mobile-concepts"
        aria-label="Key terms and syllabus context"
        className={`${
          showMobileConcepts ? "flex" : "hidden"
        } min-w-0 flex-col justify-between gap-3 rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] p-3 sm:p-3.5 lg:flex`}
      >
        <div className="space-y-2.5">
          <div className="border-b border-[var(--hero-border)] pb-2">
            <span className="text-[11.5px] font-semibold text-[var(--hero-text-primary)]">
              Core Concepts
            </span>
          </div>

          {unit.keyTerms.map((item) => (
            <div
              key={item.term}
              className="rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] p-2.5"
            >
              <div className="text-[11.5px] font-semibold text-[var(--hero-text-primary)]">
                {item.term}
              </div>
              <p className="mt-0.5 text-[11px] leading-[1.45] text-[var(--hero-text-secondary)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-2 rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] p-2.5">
          <div className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--hero-text-muted)]">
            Mapped Exam Papers
          </div>
          <p className="text-[11.5px] font-medium text-[var(--hero-text-primary)]">
            {unit.relatedPyqLabel}
          </p>
          <Link
            href={unit.href}
            className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[var(--hero-accent)] hover:underline dark:text-[#9BB8EC]"
          >
            Open {unit.subjectCode} syllabus
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </div>
  );
}
