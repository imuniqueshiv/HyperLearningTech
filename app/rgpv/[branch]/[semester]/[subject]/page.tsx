import fs from "node:fs/promises";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, NotebookText } from "lucide-react";
import { AcademicBreadcrumb } from "@/components/university/academic-breadcrumb";
import { getBranchCurriculumConfig } from "@/components/university/branch-curriculum-meta";
import {
  ExaminationLibrary,
  type ExamPaperItem,
} from "@/components/university/examination-library";
import {
  SubjectIllustration,
  resolveDisciplineKind,
} from "@/components/university/subject-illustration";
import { getPYQs, getSyllabus } from "@/lib/content";
import { toPaperSlug } from "@/lib/content/paper-slug";
import { getRgpvSubjectFile } from "@/lib/content/rgpv-paths";
import { branches } from "@/lib/data/branches";
import { getSubjectsBySemester } from "@/lib/data/subjects";
import { buildPageMetadata, formatSemesterLabel } from "@/lib/seo/metadata";

export const revalidate = 86400;
export const dynamicParams = true;

export async function generateStaticParams() {
  const paths: Array<{ branch: string; semester: string; subject: string }> =
    [];
  for (const branch of branches.filter(
    (branch) => branch.status === "Available"
  )) {
    for (const semester of [
      "semester-1",
      "semester-2",
      "semester-3",
      "semester-4",
      "semester-5",
      "semester-6",
      "semester-7",
      "semester-8",
    ]) {
      for (const subject of getSubjectsBySemester(branch.id, semester)) {
        const segment = subject.contentSlug ?? subject.code.toLowerCase();
        const syllabusPath = getRgpvSubjectFile(
          branch.id,
          semester,
          segment,
          "syllabus.json"
        );
        const pyqsPath = getRgpvSubjectFile(
          branch.id,
          semester,
          segment,
          "pyqs.json"
        );
        const exists = await Promise.allSettled([
          fs.access(syllabusPath),
          fs.access(pyqsPath),
        ]);
        if (exists.some((result) => result.status === "fulfilled")) {
          paths.push({ branch: branch.id, semester, subject: segment });
        }
      }
    }
  }
  return paths;
}

interface SubjectPageProps {
  params: Promise<{
    branch: string;
    semester: string;
    subject: string;
  }>;
}

export async function generateMetadata({
  params,
}: SubjectPageProps): Promise<Metadata> {
  const { branch, semester, subject } = await params;
  const subjectExists = getSubjectsBySemester(branch, semester).some(
    (item) => (item.contentSlug ?? item.code.toLowerCase()) === subject
  );
  if (
    !branches.some(
      (item) => item.status === "Available" && item.id === branch
    ) ||
    !subjectExists
  ) {
    notFound();
  }
  const syllabus = await getSyllabus(branch, semester, subject);
  const subjectTitle = syllabus?.subject?.title || subject.toUpperCase();
  const semesterLabel = formatSemesterLabel(semester);

  return buildPageMetadata({
    title: `${subjectTitle} · ${branch.toUpperCase()} ${semesterLabel}`,
    description: `Syllabus, previous-year questions, and AI study tools for ${subjectTitle} (${branch.toUpperCase()} ${semesterLabel}) on Hyper Learning Tech.`,
    path: `/rgpv/${branch}/${semester}/${subject}`,
  });
}

export default async function SubjectPage({ params }: SubjectPageProps) {
  const { branch, semester, subject } = await params;
  const subjectMeta = getSubjectsBySemester(branch, semester).find(
    (item) => (item.contentSlug ?? item.code.toLowerCase()) === subject
  );
  if (
    !branches.some(
      (item) => item.status === "Available" && item.id === branch
    ) ||
    !subjectMeta
  ) {
    notFound();
  }

  const [syllabus, pyqs] = await Promise.all([
    getSyllabus(branch, semester, subject),
    getPYQs(branch, semester, subject),
  ]);

  const branchInfo = branches.find((item) => item.id === branch);
  const branchDisplayName = branchInfo?.name ?? branch.toUpperCase();
  const branchConfig = getBranchCurriculumConfig(branch, branchDisplayName);
  const semesterLabel = formatSemesterLabel(semester);

  const subjectTitle =
    subjectMeta.name || syllabus?.subject?.title || subject.toUpperCase();
  const subjectCode = subjectMeta.code;
  const moduleCount = Array.isArray(syllabus?.modules)
    ? syllabus.modules.length
    : 0;
  const hasSyllabus = moduleCount > 0;
  const discipline = resolveDisciplineKind(subjectTitle, subjectCode);

  const rawPapers: Array<{
    exam?: string;
    month?: string;
    year?: number;
    questions?: unknown[];
  }> = Array.isArray(pyqs?.papers) ? pyqs.papers : [];

  const papers: ExamPaperItem[] = rawPapers
    .filter((p) => p.month && typeof p.year === "number")
    .map((p, index) => ({
      id: `${p.exam ?? p.month}-${p.year}-${index}`,
      exam: p.exam ?? `${p.month} ${p.year}`,
      month: String(p.month),
      year: Number(p.year),
      slug: `/rgpv/${branch}/${semester}/${subject}/pyqs/${toPaperSlug(
        String(p.month),
        Number(p.year)
      )}`,
      questionCount: Array.isArray(p.questions) ? p.questions.length : 0,
    }));

  const syllabusHref = `/rgpv/${branch}/${semester}/${subject}/syllabus`;
  const aiHref = `/rgpv/${branch}/${semester}/${subject}/ai`;

  return (
    <main className="landing-v9-root flex-1 bg-[var(--landing-background)] text-[var(--landing-text-primary)] font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
      <section className="route-page-enter relative overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div className="absolute right-[-8%] top-[-120px] h-[420px] w-[580px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(38,59,99,0.06)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(18,40,74,0.34)_0%,transparent_68%)]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-6 pb-14 sm:px-8 sm:pt-8 sm:pb-16 lg:px-10 lg:pt-9 lg:pb-20">
          <AcademicBreadcrumb
            items={[
              { label: "Home", href: "/", icon: "home" },
              { label: "RGPV", href: "/rgpv", icon: "university" },
              {
                label: branchConfig.breadcrumbLabel,
                href: `/rgpv/${branch}`,
              },
              {
                label: semesterLabel,
                href: `/rgpv/${branch}/${semester}`,
              },
              { label: subjectCode },
            ]}
          />

          {/* Card-Free Integrated Subject Header */}
          <header className="border-b border-[var(--landing-border)] pb-7 sm:pb-9">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
                  <span className="font-[family-name:var(--font-geist-mono),monospace] font-medium text-[var(--landing-text-primary)]">
                    {subjectCode}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[var(--landing-text-muted)]"
                  >
                    ·
                  </span>
                  <span className="text-[var(--landing-text-secondary)]">
                    {branchConfig.breadcrumbLabel} · {semesterLabel}
                  </span>
                  {subjectMeta.group && (
                    <>
                      <span
                        aria-hidden="true"
                        className="text-[var(--landing-text-muted)]"
                      >
                        ·
                      </span>
                      <span className="text-[var(--landing-text-muted)]">
                        {subjectMeta.group}
                      </span>
                    </>
                  )}
                </div>

                <h1 className="mt-2.5 text-[clamp(1.65rem,1.25rem+1.45vw,2.45rem)] font-[560] leading-[1.1] tracking-[-0.034em] text-[var(--landing-text-primary)]">
                  {subjectTitle}
                </h1>

                <p className="mt-2.5 font-[family-name:var(--font-geist-mono),monospace] text-[12px] text-[var(--landing-text-muted)]">
                  {hasSyllabus
                    ? `${moduleCount} syllabus modules`
                    : "Curriculum overview"}
                  {" · "}
                  {papers.length} examination{" "}
                  {papers.length === 1 ? "paper" : "papers"}
                </p>

                {/* Primary & Secondary Outlined Actions */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
                  {hasSyllabus && (
                    <Link
                      prefetch={false}
                      href={syllabusHref}
                      className="group inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-[8px] bg-[#141519] px-3.5 py-2 text-[13px] font-medium text-[#FAFAFB] transition-all duration-150 hover:bg-[#263B63] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/45 dark:bg-[#F5F5F7] dark:text-[#050505] dark:hover:bg-white dark:focus-visible:ring-white/40 sm:px-4 sm:text-[13.5px]"
                    >
                      <BookOpen
                        className="h-4 w-4 shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>Subject Syllabus</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-x-[2.5px]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Link>
                  )}

                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="Dedicated subject notes route is not available yet"
                    className="inline-flex min-h-[42px] cursor-not-allowed items-center justify-center gap-2 whitespace-nowrap rounded-[8px] border border-[var(--landing-border)] bg-[var(--landing-surface)] px-3.5 py-2 text-[13px] font-medium text-[var(--landing-text-muted)] opacity-75 sm:px-4 sm:text-[13.5px]"
                  >
                    <NotebookText
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>Subject Notes</span>
                  </button>
                </div>
              </div>

              {/* Discipline Illustration */}
              <div className="hidden w-[136px] shrink-0 sm:block md:w-[168px]">
                <SubjectIllustration kind={discipline} id={subject} />
              </div>
            </div>
          </header>

          {/* Year-Grouped Examination Library */}
          <ExaminationLibrary
            subjectCode={subjectCode}
            syllabusHref={syllabusHref}
            aiHref={aiHref}
            hasSyllabus={hasSyllabus}
            papers={papers}
          />
        </div>
      </section>
    </main>
  );
}
