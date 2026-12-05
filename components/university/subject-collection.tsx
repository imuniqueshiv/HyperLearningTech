"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  NotebookText,
  Search,
  X,
} from "lucide-react";
import {
  SubjectIllustration,
  type DisciplineKind,
} from "./subject-illustration";

export interface SubjectCollectionItem {
  id: string;
  code: string;
  name: string;
  href: string;
  discipline: DisciplineKind;
  hasSyllabus: boolean;
  hasPyqs: boolean;
}

export interface SubjectCollectionSection {
  key: string;
  title: string;
  description: string;
  subjects: SubjectCollectionItem[];
}

interface SubjectCollectionProps {
  branchCode: string;
  branchDisplayName: string;
  semesterLabel: string;
  sections: SubjectCollectionSection[];
}

function SubjectCard({ subject }: { subject: SubjectCollectionItem }) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] transition-all duration-200 hover:-translate-y-[2px] hover:border-[#9CA5B5] dark:hover:border-[#464C56]">
      {/* Primary Card Area navigates to the Subject Dashboard */}
      <Link
        prefetch={false}
        href={subject.href}
        className="flex flex-1 flex-col justify-between p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#263B63]/45 dark:focus-visible:ring-[#4D77C4]/50 sm:p-5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11.5px] font-medium tracking-[0.04em] text-[var(--landing-text-muted)]">
            {subject.code}
          </span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[var(--landing-text-muted)] transition-transform duration-150 motion-safe:group-hover:translate-x-[2px] motion-safe:group-hover:-translate-y-[2px] group-hover:text-[var(--landing-text-primary)]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <h3 className="min-w-0 flex-1 text-[16px] font-[560] leading-[1.3] tracking-[-0.02em] text-[var(--landing-text-primary)] line-clamp-3 sm:text-[17px]">
            {subject.name}
          </h3>
          <div className="w-[84px] shrink-0 sm:w-[100px]">
            <SubjectIllustration kind={subject.discipline} id={subject.id} />
          </div>
        </div>
      </Link>

      {/* Integrated Monochrome Resource Toolbar (#191B1E dark / #EEF1F6 light) */}
      <div className="flex flex-nowrap items-center gap-1.5 border-t border-[var(--landing-border)] bg-[var(--landing-surface-elevated)] px-3 py-2.5 sm:px-4">
        {subject.hasSyllabus && (
          <Link
            prefetch={false}
            href={`${subject.href}/syllabus`}
            className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-[7px] border border-[var(--landing-border)] bg-[var(--landing-surface)] px-2 py-1.5 text-[11.5px] font-medium text-[var(--landing-text-secondary)] transition-all duration-150 hover:border-[#9CA5B5] hover:text-[var(--landing-text-primary)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/45 dark:hover:border-[#464C56] dark:focus-visible:ring-[#4D77C4]/50 sm:px-2.5 sm:text-[12px]"
          >
            <BookOpen
              className="h-3.5 w-3.5 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Syllabus</span>
          </Link>
        )}

        {subject.hasPyqs && (
          <Link
            prefetch={false}
            href={`${subject.href}#examination-library`}
            className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-[7px] border border-[var(--landing-border)] bg-[var(--landing-surface)] px-2 py-1.5 text-[11.5px] font-medium text-[var(--landing-text-secondary)] transition-all duration-150 hover:border-[#9CA5B5] hover:text-[var(--landing-text-primary)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/45 dark:hover:border-[#464C56] dark:focus-visible:ring-[#4D77C4]/50 sm:px-2.5 sm:text-[12px]"
          >
            <FileText
              className="h-3.5 w-3.5 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>PYQs</span>
          </Link>
        )}

        <button
          type="button"
          disabled
          aria-disabled="true"
          title="Dedicated subject notes route is not available yet"
          className="inline-flex min-h-[36px] flex-1 cursor-not-allowed items-center justify-center gap-1.5 whitespace-nowrap rounded-[7px] border border-[var(--landing-border)] bg-[var(--landing-surface)] px-2 py-1.5 text-[11.5px] font-medium text-[var(--landing-text-muted)] opacity-75 sm:px-2.5 sm:text-[12px]"
        >
          <NotebookText
            className="h-3.5 w-3.5 shrink-0"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>Notes</span>
        </button>
      </div>
    </article>
  );
}

export function SubjectCollection({
  branchCode,
  branchDisplayName,
  semesterLabel,
  sections,
}: SubjectCollectionProps) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const totalSubjects = useMemo(
    () => sections.reduce((sum, sec) => sum + sec.subjects.length, 0),
    [sections]
  );

  const filteredSections = useMemo(() => {
    if (!normalizedQuery) return sections;

    return sections
      .map((sec) => ({
        ...sec,
        subjects: sec.subjects.filter(
          (item) =>
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.code.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((sec) => sec.subjects.length > 0);
  }, [sections, normalizedQuery]);

  const filteredCount = useMemo(
    () => filteredSections.reduce((sum, sec) => sum + sec.subjects.length, 0),
    [filteredSections]
  );

  const showSectionHeadings =
    sections.length > 1 ||
    (sections.length === 1 && sections[0].key !== "core");

  return (
    <div>
      {/* Compact Header + Subject Search Toolbar */}
      <div className="flex flex-col gap-5 border-b border-[var(--landing-border)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <header className="max-w-[680px]">
          <p className="text-[12px] font-medium tracking-[-0.01em] text-[var(--landing-text-muted)] sm:text-[12.5px]">
            Academic Collection · {branchCode} · {semesterLabel}
          </p>

          <h1 className="mt-2 text-[clamp(1.7rem,1.3rem+1.45vw,2.5rem)] font-[560] leading-[1.1] tracking-[-0.034em] text-[var(--landing-text-primary)]">
            Your subjects.
          </h1>

          <p className="mt-2.5 max-w-[58ch] text-[14.5px] leading-[1.6] text-[var(--landing-text-secondary)] sm:text-[15.5px]">
            Structured syllabus units, examination papers, and AI guidance for{" "}
            {branchDisplayName} · {semesterLabel}.
          </p>
        </header>

        {/* Subject Count & Search Controls */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center lg:shrink-0">
          <span className="inline-flex w-fit items-center rounded-md border border-[var(--landing-border)] bg-[var(--landing-surface)] px-2.5 py-1.5 font-[family-name:var(--font-geist-mono),monospace] text-[11.5px] text-[var(--landing-text-secondary)]">
            {normalizedQuery
              ? `${filteredCount} of ${totalSubjects} subjects`
              : `${totalSubjects} ${totalSubjects === 1 ? "subject" : "subjects"}`}
          </span>

          <div className="relative w-full sm:w-[270px] lg:w-[290px]">
            <label htmlFor="subject-collection-search" className="sr-only">
              Search subjects by name or code
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--landing-text-muted)]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              id="subject-collection-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or code..."
              className="h-10 w-full rounded-[8px] border border-[var(--landing-border)] bg-[var(--landing-surface)] pl-9 pr-8 text-[13.5px] text-[var(--landing-text-primary)] placeholder:text-[var(--landing-text-muted)] transition-colors duration-150 focus-visible:border-[#263B63]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/25 dark:focus-visible:border-[#464C56] dark:focus-visible:ring-[#4D77C4]/35"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear subject search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--landing-text-muted)] transition-colors hover:text-[var(--landing-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Subject Grid / Sections */}
      {filteredSections.length === 0 ? (
        <div className="mt-8 rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] p-8 text-center sm:p-10">
          <p className="text-[15px] font-medium text-[var(--landing-text-primary)]">
            No subjects match &ldquo;{query.trim()}&rdquo;
          </p>
          <p className="mt-1.5 text-[13.5px] text-[var(--landing-text-secondary)]">
            Try searching by subject code (for example{" "}
            {sections[0]?.subjects[0]?.code ?? "BT-201"}) or clear the filter.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-4 inline-flex min-h-[38px] items-center justify-center rounded-[7px] border border-[var(--landing-border)] bg-[var(--landing-surface-elevated)] px-4 py-1.5 text-[13px] font-medium text-[var(--landing-text-primary)] transition-colors duration-150 hover:border-[#9CA5B5] active:scale-[0.98] dark:hover:border-[#464C56]"
          >
            Show all subjects
          </button>
        </div>
      ) : (
        <div className="mt-7 space-y-10 sm:mt-8">
          {filteredSections.map((section) => (
            <section key={section.key} aria-labelledby={`sec-${section.key}`}>
              {showSectionHeadings && (
                <div className="mb-4 flex flex-col gap-1 sm:mb-5">
                  <h2
                    id={`sec-${section.key}`}
                    className="text-[17px] font-[560] tracking-[-0.02em] text-[var(--landing-text-primary)] sm:text-[18px]"
                  >
                    {section.title}
                  </h2>
                  <p className="max-w-[66ch] text-[13px] leading-[1.5] text-[var(--landing-text-secondary)]">
                    {section.description}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {section.subjects.map((subject) => (
                  <SubjectCard key={subject.id} subject={subject} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
