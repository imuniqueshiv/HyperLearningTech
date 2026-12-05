import fs from "node:fs/promises";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AcademicBreadcrumb } from "@/components/university/academic-breadcrumb";
import { getBranchCurriculumConfig } from "@/components/university/branch-curriculum-meta";
import {
  SubjectCollection,
  type SubjectCollectionSection,
} from "@/components/university/subject-collection";
import { resolveDisciplineKind } from "@/components/university/subject-illustration";
import { getPYQs } from "@/lib/content";
import { getRgpvSubjectFile } from "@/lib/content/rgpv-paths";
import { branches } from "@/lib/data/branches";
import { getSubjectsBySemester, type Subject } from "@/lib/data/subjects";
import { buildPageMetadata, formatSemesterLabel } from "@/lib/seo/metadata";

export const revalidate = 86400;
export const dynamicParams = true;

export function generateStaticParams() {
  const availableBranches = branches.filter(
    (branch) => branch.status === "Available"
  );
  return availableBranches.flatMap((branch) =>
    [
      "semester-1",
      "semester-2",
      "semester-3",
      "semester-4",
      "semester-5",
      "semester-6",
      "semester-7",
      "semester-8",
    ]
      .filter(
        (semester) => getSubjectsBySemester(branch.id, semester).length > 0
      )
      .map((semester) => ({ branch: branch.id, semester }))
  );
}

interface SemesterPageProps {
  params: Promise<{
    branch: string;
    semester: string;
  }>;
}

export async function generateMetadata({
  params,
}: SemesterPageProps): Promise<Metadata> {
  const { branch, semester } = await params;
  if (
    !branches.some(
      (item) => item.status === "Available" && item.id === branch
    ) ||
    getSubjectsBySemester(branch, semester).length === 0
  ) {
    notFound();
  }
  const branchInfo = branches.find((item) => item.id === branch);
  const branchName = branchInfo?.name ?? branch.toUpperCase();
  const semesterLabel = formatSemesterLabel(semester);

  return buildPageMetadata({
    title: `${branch.toUpperCase()} · ${semesterLabel}`,
    description: `Subjects, syllabus, and previous-year questions for ${branchName} ${semesterLabel} on Hyper Learning Tech.`,
    path: `/rgpv/${branch}/${semester}`,
  });
}

function subjectSegment(subject: Subject) {
  return subject.contentSlug ?? subject.code.toLowerCase();
}

async function checkResourceAvailability(
  branch: string,
  semester: string,
  subject: Subject
) {
  const segment = subjectSegment(subject);
  const syllabusPath = getRgpvSubjectFile(
    branch,
    semester,
    segment,
    "syllabus.json"
  );

  const [hasSyllabus, pyqs] = await Promise.all([
    fs
      .access(/* turbopackIgnore: true */ syllabusPath)
      .then(() => true)
      .catch(() => false),
    getPYQs(branch, semester, segment),
  ]);

  const hasPyqs = Array.isArray(pyqs?.papers) && pyqs.papers.length > 0;
  return { hasSyllabus, hasPyqs };
}

function buildSubjectSections(
  branch: string,
  semester: string,
  subjects: Subject[],
  availabilityById: Map<string, { hasSyllabus: boolean; hasPyqs: boolean }>
): SubjectCollectionSection[] {
  const toItem = (subject: Subject) => {
    const flags = availabilityById.get(subject.id) ?? {
      hasSyllabus: false,
      hasPyqs: false,
    };
    return {
      id: subject.id,
      code: subject.code,
      name: subject.name,
      href: `/rgpv/${branch}/${semester}/${subjectSegment(subject)}`,
      discipline: resolveDisciplineKind(subject.name, subject.code),
      hasSyllabus: flags.hasSyllabus,
      hasPyqs: flags.hasPyqs,
    };
  };

  const core = subjects.filter((subject) => !subject.group);
  const groupNames: string[] = [];

  for (const subject of subjects) {
    if (subject.group && !groupNames.includes(subject.group)) {
      groupNames.push(subject.group);
    }
  }

  const sections: SubjectCollectionSection[] = [];

  if (core.length > 0) {
    sections.push({
      key: "core",
      title: "Core Subjects",
      description: "Compulsory subjects for this semester.",
      subjects: core.map(toItem),
    });
  }

  for (const name of groupNames) {
    const groupSubjects = subjects.filter((subject) => subject.group === name);
    const groupCode = groupSubjects.find(
      (subject) => subject.groupCode
    )?.groupCode;

    sections.push({
      key: name,
      title: groupCode ? `${name} · ${groupCode}` : name,
      description: groupCode
        ? `Choose one subject from ${groupCode}. The other options are alternatives, not additional compulsory subjects.`
        : "Choose one subject from this group. The other options are alternatives, not additional compulsory subjects.",
      subjects: groupSubjects.map(toItem),
    });
  }

  return sections;
}

export default async function SemesterPage({ params }: SemesterPageProps) {
  const { branch, semester } = await params;
  const subjects = getSubjectsBySemester(branch, semester);
  if (
    !branches.some(
      (item) => item.status === "Available" && item.id === branch
    ) ||
    subjects.length === 0
  ) {
    notFound();
  }

  const branchInfo = branches.find((item) => item.id === branch);
  const branchDisplayName = branchInfo?.name ?? branch.toUpperCase();
  const branchConfig = getBranchCurriculumConfig(branch, branchDisplayName);
  const semesterLabel = formatSemesterLabel(semester);

  const availabilityEntries = await Promise.all(
    subjects.map(
      async (subject) =>
        [
          subject.id,
          await checkResourceAvailability(branch, semester, subject),
        ] as const
    )
  );
  const availabilityById = new Map(availabilityEntries);
  const sections = buildSubjectSections(
    branch,
    semester,
    subjects,
    availabilityById
  );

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
              { label: semesterLabel },
            ]}
          />

          <SubjectCollection
            branchCode={branch.toUpperCase()}
            branchDisplayName={branchDisplayName}
            semesterLabel={semesterLabel}
            sections={sections}
          />
        </div>
      </section>
    </main>
  );
}
