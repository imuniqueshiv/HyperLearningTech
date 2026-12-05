"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpDown, BookOpen, Sparkles } from "lucide-react";
import { DocumentSheetIllustration } from "./subject-illustration";

export interface ExamPaperItem {
  id: string;
  exam: string;
  month: string;
  year: number;
  slug: string;
  questionCount: number;
}

interface ExaminationLibraryProps {
  subjectCode: string;
  syllabusHref: string;
  aiHref: string;
  hasSyllabus: boolean;
  papers: ExamPaperItem[];
}

const CANONICAL_SESSION_ORDER = ["June", "December", "May", "November"];

function normalizeSessionName(month: string): string {
  const cleaned = month.trim();
  if (!cleaned) return "Other";
  const lower = cleaned.toLowerCase();
  if (lower.startsWith("jun")) return "June";
  if (lower.startsWith("dec")) return "December";
  if (lower.startsWith("nov")) return "November";
  if (lower === "may") return "May";
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
}

export function ExaminationLibrary({
  subjectCode,
  syllabusHref,
  aiHref,
  hasSyllabus,
  papers,
}: ExaminationLibraryProps) {
  const [selectedSession, setSelectedSession] = useState<string>("All");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  const sessionOptions = useMemo(() => {
    const present = new Set<string>(
      papers.map((paper) => normalizeSessionName(paper.month))
    );
    // Keep canonical June and December pills available plus any extra sessions found in real data
    const combined = new Set<string>(["June", "December", ...present]);
    const ordered = Array.from(combined).sort((a, b) => {
      const idxA = CANONICAL_SESSION_ORDER.indexOf(a);
      const idxB = CANONICAL_SESSION_ORDER.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });
    return ["All", ...ordered];
  }, [papers]);

  const filteredAndSorted = useMemo(() => {
    const matching =
      selectedSession === "All"
        ? papers
        : papers.filter(
            (paper) => normalizeSessionName(paper.month) === selectedSession
          );

    return [...matching].sort((a, b) => {
      if (a.year !== b.year) {
        return sortOrder === "newest" ? b.year - a.year : a.year - b.year;
      }
      const orderA = CANONICAL_SESSION_ORDER.indexOf(
        normalizeSessionName(a.month)
      );
      const orderB = CANONICAL_SESSION_ORDER.indexOf(
        normalizeSessionName(b.month)
      );
      return sortOrder === "newest" ? orderB - orderA : orderA - orderB;
    });
  }, [papers, selectedSession, sortOrder]);

  const yearGroups = useMemo(() => {
    const groups: Array<{ year: number; items: ExamPaperItem[] }> = [];
    for (const paper of filteredAndSorted) {
      const last = groups[groups.length - 1];
      if (!last || last.year !== paper.year) {
        groups.push({ year: paper.year, items: [paper] });
      } else {
        last.items.push(paper);
      }
    }
    return groups;
  }, [filteredAndSorted]);

  return (
    <section
      id="examination-library"
      aria-labelledby="exam-library-heading"
      className="mt-8 scroll-mt-24 sm:mt-10"
    >
      {/* Library Header + Filter & Sort Bar */}
      <div className="flex flex-col gap-5 border-b border-[var(--landing-border)] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--landing-text-muted)]">
            Examination Library
          </p>
          <h2
            id="exam-library-heading"
            className="mt-1.5 text-[clamp(1.375rem,1.15rem+0.9vw,1.9rem)] font-[560] leading-[1.15] tracking-[-0.028em] text-[var(--landing-text-primary)]"
          >
            Previous year papers.
          </h2>
          <p className="mt-1.5 text-[14px] text-[var(--landing-text-secondary)]">
            Prepare with past RGPV examinations.
          </p>
        </div>

        {papers.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Session Filter Segmented Control */}
            <div
              role="group"
              aria-label="Filter papers by examination session"
              className="inline-flex flex-wrap items-center gap-1 rounded-[8px] border border-[var(--landing-border)] bg-[var(--landing-surface)] p-1"
            >
              {sessionOptions.map((session) => {
                const active = selectedSession === session;
                return (
                  <button
                    key={session}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSession(session)}
                    className={`min-h-[32px] rounded-[6px] px-2.5 py-1 text-[12px] font-medium transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/45 dark:focus-visible:ring-[#4D77C4]/50 ${
                      active
                        ? "bg-[#141519] text-[#FAFAFB] dark:bg-[#F5F5F7] dark:text-[#050505]"
                        : "text-[var(--landing-text-secondary)] hover:bg-[var(--landing-surface-elevated)] hover:text-[var(--landing-text-primary)]"
                    }`}
                  >
                    {session === "All" ? "All papers" : session}
                  </button>
                );
              })}
            </div>

            {/* Year Sort Select */}
            <div className="relative inline-flex items-center">
              <label htmlFor="exam-sort-order" className="sr-only">
                Sort examination papers by year
              </label>
              <ArrowUpDown
                className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[var(--landing-text-muted)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <select
                id="exam-sort-order"
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value as "newest" | "oldest")
                }
                className="h-10 cursor-pointer rounded-[8px] border border-[var(--landing-border)] bg-[var(--landing-surface)] pl-8 pr-3 text-[12.5px] font-medium text-[var(--landing-text-primary)] transition-colors duration-150 hover:border-[#9CA5B5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/45 dark:hover:border-[#464C56] dark:focus-visible:ring-[#4D77C4]/50"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </div>

            {/* Filtered Count */}
            <span className="rounded-md border border-[var(--landing-border)] bg-[var(--landing-surface)] px-2.5 py-2 font-[family-name:var(--font-geist-mono),monospace] text-[11.5px] text-[var(--landing-text-secondary)]">
              {filteredAndSorted.length}{" "}
              {filteredAndSorted.length === 1 ? "paper" : "papers"}
            </span>
          </div>
        )}
      </div>

      {/* Empty States or Year-Grouped Papers */}
      {papers.length === 0 ? (
        <div className="mt-6 rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] p-6 sm:p-8">
          <h3 className="text-[15px] font-medium text-[var(--landing-text-primary)]">
            No previous year papers mapped yet
          </h3>
          <p className="mt-1.5 max-w-[54ch] text-[13.5px] leading-[1.55] text-[var(--landing-text-secondary)]">
            Past examination papers for {subjectCode} have not been added yet.
            Start with the module syllabus or ask Hyper AI for topic guidance.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {hasSyllabus && (
              <Link
                prefetch={false}
                href={syllabusHref}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-[7px] bg-[#141519] px-3.5 py-1.5 text-[12.5px] font-medium text-[#FAFAFB] transition-colors duration-150 hover:bg-[#263B63] dark:bg-[#F5F5F7] dark:text-[#050505] dark:hover:bg-white"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Syllabus</span>
              </Link>
            )}
            <Link
              prefetch={false}
              href={aiHref}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-[7px] border border-[#263B63]/30 bg-[#E5EBF5] px-3.5 py-1.5 text-[12.5px] font-medium text-[#17284A] transition-colors duration-150 hover:bg-[#D8E2F2] dark:border-[#36548A]/65 dark:bg-[#12284A]/75 dark:text-[#F5F5F7] dark:hover:bg-[#17345F]"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Hyper AI</span>
            </Link>
          </div>
        </div>
      ) : filteredAndSorted.length === 0 ? (
        <div className="mt-6 rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] p-6 text-center sm:p-8">
          <p className="text-[14.5px] font-medium text-[var(--landing-text-primary)]">
            No {selectedSession} examination papers found for {subjectCode}.
          </p>
          <button
            type="button"
            onClick={() => setSelectedSession("All")}
            className="mt-3.5 inline-flex min-h-[36px] items-center justify-center rounded-[7px] border border-[var(--landing-border)] bg-[var(--landing-surface-elevated)] px-3.5 py-1.5 text-[12.5px] font-medium text-[var(--landing-text-primary)] transition-colors duration-150 hover:border-[#9CA5B5] active:scale-[0.98] dark:hover:border-[#464C56]"
          >
            Show all papers
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-8">
          {yearGroups.map((group) => (
            <div key={group.year}>
              {/* Year Heading + Divider */}
              <div className="mb-3.5 flex items-center gap-3">
                <h3 className="flex items-baseline gap-2 text-[14px] font-[560] tracking-[-0.015em] text-[var(--landing-text-primary)]">
                  <span>{group.year}</span>
                  <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11.5px] font-normal text-[var(--landing-text-muted)]">
                    — {group.items.length}{" "}
                    {group.items.length === 1 ? "paper" : "papers"}
                  </span>
                </h3>
                <div
                  aria-hidden="true"
                  className="h-px flex-1 bg-[var(--landing-border)]"
                />
              </div>

              {/* Compact Paper Cards */}
              <div className="grid grid-cols-1 gap-3.5 min-[540px]:grid-cols-2 lg:grid-cols-3">
                {group.items.map((paper) => (
                  <Link
                    key={paper.id}
                    prefetch={false}
                    href={paper.slug}
                    className="group flex items-center justify-between gap-3.5 rounded-[11px] border border-[var(--landing-border)] bg-[var(--landing-surface)] p-4 transition-all duration-200 hover:-translate-y-[2px] hover:border-[#9CA5B5] hover:bg-[var(--landing-surface-elevated)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/45 dark:hover:border-[#464C56] dark:focus-visible:ring-[#4D77C4]/50"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <DocumentSheetIllustration subjectCode={subjectCode} />
                      <div className="min-w-0">
                        <h4 className="truncate text-[15px] font-[560] leading-tight tracking-[-0.015em] text-[var(--landing-text-primary)]">
                          {paper.month} {paper.year}
                        </h4>
                        <p className="mt-1 truncate font-[family-name:var(--font-geist-mono),monospace] text-[11.5px] text-[var(--landing-text-muted)]">
                          {subjectCode}
                          {paper.questionCount > 0
                            ? ` · ${paper.questionCount} questions`
                            : " · RGPV Paper"}
                        </p>
                        <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-[var(--landing-text-secondary)] transition-colors duration-150 group-hover:text-[var(--landing-text-primary)]">
                          <span>Open Paper</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-150 motion-safe:group-hover:translate-x-[2.5px]"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
