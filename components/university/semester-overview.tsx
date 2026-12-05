import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { branches } from "@/lib/data/branches";
import { getSubjectsBySemester } from "@/lib/data/subjects";
import { AcademicBreadcrumb } from "./academic-breadcrumb";
import {
  commonFirstYearSemesters,
  getBranchCurriculumConfig,
} from "./branch-curriculum-meta";
import { BranchTechnicalDiagram } from "./branch-technical-diagram";
import { SemesterRow } from "./semester-row";
import { YearPanel } from "./year-panel";

export default function SemesterOverview({ branch }: { branch: string }) {
  const branchInfo = branches.find((b) => b.id === branch);
  const branchDisplayName = branchInfo?.name ?? branch.toUpperCase();
  const isCommon = branch === "common";
  const config = getBranchCurriculumConfig(branch, branchDisplayName);

  const subjectCounts: Record<string, number> = {};
  for (let i = 1; i <= 8; i++) {
    const semId = `semester-${i}`;
    const count = getSubjectsBySemester(branch, semId).length;
    if (count > 0) {
      subjectCounts[semId] = count;
    }
  }

  return (
    <section className="route-page-enter relative overflow-x-clip bg-[var(--landing-background)] font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
      {/* Restrained 5% Midnight-Blue Atmospheric Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute right-[-8%] top-[-120px] h-[440px] w-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(38,59,99,0.06)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(18,40,74,0.34)_0%,transparent_68%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-6 pb-12 sm:px-8 sm:pt-8 sm:pb-16 lg:px-10 lg:pt-9 lg:pb-20">
        {/* Lightweight Academic Breadcrumb */}
        <AcademicBreadcrumb branchLabel={config.breadcrumbLabel} />

        {/* Two-Part Editorial Header + Branch Technical Illustration */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
          <header className="lg:col-span-7">
            <p className="text-[12px] font-medium tracking-[-0.01em] text-[var(--landing-text-muted)] sm:text-[12.5px]">
              {config.eyebrow}
            </p>

            <h1 className="mt-2.5 text-[clamp(1.7rem,1.28rem+1.5vw,2.65rem)] font-[560] leading-[1.08] tracking-[-0.036em] text-[var(--landing-text-primary)]">
              {config.headline.accent ? (
                <>
                  <span className="block text-[#525864] dark:text-[#B7BCC6]">
                    {config.headline.primary}
                  </span>
                  <span
                    className={
                      config.headline.italicAccent
                        ? "block pb-[0.04em] font-[Georgia,'Times_New_Roman',serif] text-[1.12em] font-normal italic leading-[1.06] tracking-[-0.028em] text-[var(--landing-text-primary)]"
                        : "block text-[var(--landing-text-primary)]"
                    }
                  >
                    {config.headline.accent}
                  </span>
                </>
              ) : (
                config.headline.primary
              )}
            </h1>

            <p className="mt-3.5 max-w-[54ch] text-[14.5px] leading-[1.6] text-[var(--landing-text-secondary)] sm:text-[15.5px]">
              {config.subtitle}
            </p>
          </header>

          <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
            <BranchTechnicalDiagram branchId={branch} />
          </div>
        </div>

        {/* Common First Year Layout */}
        {isCommon ? (
          <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-9 sm:grid-cols-2 lg:gap-6">
            {commonFirstYearSemesters.map((sem) => {
              const count = subjectCounts[sem.id];
              return (
                <Link
                  key={sem.id}
                  prefetch={false}
                  href={`/rgpv/common/${sem.id}`}
                  className="group flex flex-col justify-between rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] p-4 shadow-[0_1px_2px_rgba(20,21,25,0.04)] transition-all duration-200 hover:border-[#BCC3CF] hover:bg-[var(--landing-surface-elevated)] active:bg-[#1B1F26]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/45 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_14px_34px_-18px_rgba(0,0,0,0.9)] dark:hover:border-[#383E48] dark:active:bg-[#1B1F26] dark:focus-visible:ring-[#4D77C4]/50 sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-[family-name:var(--font-geist-mono),monospace] text-[22px] font-medium tracking-[-0.03em] text-[var(--landing-text-primary)] sm:text-[26px]">
                        {sem.num}
                      </span>
                      {typeof count === "number" && count > 0 && (
                        <span className="rounded-md border border-[var(--landing-border)] bg-[var(--landing-surface-elevated)] px-2 py-0.5 font-[family-name:var(--font-geist-mono),monospace] text-[11px] font-medium text-[var(--landing-text-secondary)]">
                          {count} {count === 1 ? "subject" : "subjects"}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-4 text-[18px] font-[560] leading-tight tracking-[-0.02em] text-[var(--landing-text-primary)] sm:text-[20px]">
                      {sem.title}
                    </h2>

                    <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[var(--landing-text-secondary)]">
                      {sem.description}
                    </p>
                  </div>

                  <div className="mt-6 flex min-h-[32px] items-center justify-between border-t border-[var(--landing-border)] pt-3.5 text-[13px] font-medium text-[var(--landing-text-primary)]">
                    <span>Explore Curriculum</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[var(--landing-text-muted)] transition-all duration-150 motion-safe:group-hover:translate-x-[2.5px] group-hover:text-[var(--landing-text-primary)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          /* Engineering Branches Three-Column Year Panels */
          <>
            <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-9 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {config.years.map((yearBlock) => (
                <YearPanel
                  key={yearBlock.id}
                  year={yearBlock}
                  branch={branch}
                  subjectCounts={subjectCounts}
                />
              ))}
            </div>

            {/* Optional CSBS 1st Year Foundation (preserved for real CSBS Sem 1 & 2 routes) */}
            {config.csbsFoundationSemesters && (
              <div className="mt-5 overflow-hidden rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] shadow-[0_1px_2px_rgba(20,21,25,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_14px_34px_-18px_rgba(0,0,0,0.9)]">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--landing-border)] px-4 py-3.5 sm:px-5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] font-medium uppercase tracking-[0.07em] text-[var(--landing-text-muted)]">
                      Year I
                    </span>
                    <h2 className="text-[16px] font-[560] tracking-[-0.015em] text-[var(--landing-text-primary)]">
                      1st Year · CSBS Foundation
                    </h2>
                  </div>
                  <span className="text-[12.5px] text-[var(--landing-text-secondary)]">
                    Branch-specific first-year curriculum
                  </span>
                </div>
                <div className="grid grid-cols-1 divide-y divide-[var(--landing-border)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                  {config.csbsFoundationSemesters.map((semester) => (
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
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
