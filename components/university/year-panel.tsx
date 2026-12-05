import type { SemesterMeta, YearMeta } from "./branch-curriculum-meta";
import { SemesterRow } from "./semester-row";

interface YearPanelProps {
  year: YearMeta;
  branch: string;
  subjectCounts: Record<string, number>;
}

export function YearPanel({ year, branch, subjectCounts }: YearPanelProps) {
  return (
    <section
      aria-labelledby={`${year.id}-heading`}
      className="flex h-full flex-col overflow-hidden rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] shadow-[0_1px_2px_rgba(20,21,25,0.04)] transition-colors duration-200 hover:border-[#BCC3CF] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_14px_34px_-18px_rgba(0,0,0,0.9)] dark:hover:border-[#383E48]"
    >
      {/* Year Panel Header — aligned baseline across desktop columns */}
      <div className="border-b border-[var(--landing-border)] p-4 sm:p-5 lg:min-h-[140px]">
        <div className="flex items-center justify-between gap-2">
          <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] font-medium uppercase tracking-[0.07em] text-[var(--landing-text-muted)]">
            {year.badge}
          </span>
          <span className="rounded-md border border-[var(--landing-border)] bg-[var(--landing-surface-elevated)] px-2 py-0.5 font-[family-name:var(--font-geist-mono),monospace] text-[10.5px] font-medium text-[var(--landing-text-secondary)] dark:border-[#383E48]">
            Sem {year.semesters[0].num}–{year.semesters[1].num}
          </span>
        </div>

        <h2
          id={`${year.id}-heading`}
          className="mt-2.5 text-[18px] font-[560] leading-tight tracking-[-0.022em] text-[var(--landing-text-primary)] sm:text-[19px]"
        >
          {year.title}
        </h2>

        <p className="mt-1.5 text-[13px] leading-[1.52] text-[var(--landing-text-secondary)]">
          {year.description}
        </p>
      </div>

      {/* Equal-Height Semester Navigation Rows */}
      <div className="grid flex-1 grid-rows-2 divide-y divide-[var(--landing-border)]">
        {year.semesters.map((semester: SemesterMeta) => (
          <SemesterRow
            key={semester.id}
            num={semester.num}
            title={semester.title}
            description={semester.description}
            href={`/rgpv/${branch}/${semester.id}`}
            subjectCount={subjectCounts[semester.id]}
          />
        ))}
      </div>
    </section>
  );
}
