"use client";

import { useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  FileText,
  GraduationCap,
  Layers3,
  RotateCw,
  Search,
  Sparkles,
} from "lucide-react";

interface EcosystemStage {
  id: string;
  step: string;
  label: string;
  status: "Available" | "Expanding";
  summary: string;
  detail: string;
  routeLabel?: string;
  routeHref?: string;
  icon: React.ElementType;
}

const stages: EcosystemStage[] = [
  {
    id: "university",
    step: "01",
    label: "University",
    status: "Available",
    summary: "Start from an academic structure tailored to your institution.",
    detail:
      "RGPV B.Tech branches and semesters are live with clean curriculum hierarchies; additional Indian universities such as AKTU and RTU are planned.",
    routeLabel: "Browse RGPV Hub",
    routeHref: "/rgpv",
    icon: GraduationCap,
  },
  {
    id: "subject",
    step: "02",
    label: "Subject",
    status: "Available",
    summary: "Open subjects by branch and semester without guesswork.",
    detail:
      "Each course page brings together official subject codes, unit layouts, and available exam archives in one consistent directory.",
    routeLabel: "Explore Subjects",
    routeHref: "/subjects",
    icon: Layers3,
  },
  {
    id: "syllabus",
    step: "03",
    label: "Syllabus",
    status: "Available",
    summary: "Read unit-by-unit academic breakdowns instead of raw PDF scans.",
    detail:
      "549 branch-semester syllabus files break subjects into 1,931 clear units and 13,478 topics ready for structured study.",
    routeLabel: "Open Syllabus Directory",
    routeHref: "/subjects",
    icon: BookOpen,
  },
  {
    id: "topic",
    step: "04",
    label: "Topic",
    status: "Available",
    summary: "Focus on individual concepts at exam granularity.",
    detail:
      "Drill directly into topic-wise explanations rather than scrolling across 40-page textbooks or unorganized notes.",
    icon: Search,
  },
  {
    id: "notes",
    step: "05",
    label: "Notes",
    status: "Available",
    summary: "Generate clean revision summaries and key concepts on demand.",
    detail:
      "Topic notes keep definitions, equations, and scoring structure scannable for quick pre-exam recall.",
    icon: Sparkles,
  },
  {
    id: "pyqs",
    step: "06",
    label: "PYQs",
    status: "Available",
    summary: "See how every concept actually appears in university exams.",
    detail:
      "441 previous-year papers and 3,517 questions are mapped alongside curriculum units so high-yield patterns stand out immediately.",
    routeLabel: "View RGPV PYQs",
    routeHref: "/rgpv",
    icon: FileText,
  },
  {
    id: "ai-guidance",
    step: "07",
    label: "AI Guidance",
    status: "Available",
    summary: "Ask contextual follow-ups grounded in the subject you study.",
    detail:
      "Subject AI workspaces assist with clarifications, derivations, and answer framing right inside the active RGPV subject view.",
    icon: BrainCircuit,
  },
  {
    id: "revision",
    step: "08",
    label: "Revision",
    status: "Expanding",
    summary: "Plan semester grades and long-term study continuity.",
    detail:
      "Target CGPA planning is live today, while deeper personalized revision history and cross-semester analytics continue expanding.",
    routeLabel: "Open Target CGPA",
    routeHref: "/cgpa-calculator",
    icon: RotateCw,
  },
];

const capabilities = [
  {
    title: "Syllabus-mapped PYQs",
    status: "Available",
    desc: "Past questions linked directly to RGPV units and subjects.",
  },
  {
    title: "AI-powered answers & notes",
    status: "Available",
    desc: "Structured responses generated on demand for engineering topics.",
  },
  {
    title: "Topic-wise explanations",
    status: "Available",
    desc: "Focused unit breakdowns rather than monolithic PDFs.",
  },
  {
    title: "Contextual AI guidance",
    status: "Available",
    desc: "Subject-aware help integrated on RGPV course pages.",
  },
  {
    title: "Smart resource search",
    status: "Available",
    desc: "Quick university and branch discovery from navigation.",
  },
  {
    title: "Personalized workspace",
    status: "Expanding",
    desc: "Account sign-in and dashboard preview live; full history syncing expanding.",
  },
];

export function EcosystemSection() {
  const [selectedId, setSelectedId] = useState<string>(stages[0].id);
  const activeStage = stages.find((s) => s.id === selectedId) ?? stages[0];

  return (
    <MotionConfig reducedMotion="user">
      <section className="border-t border-[var(--landing-border)] bg-[var(--landing-background)] py-12 sm:py-20 lg:py-24 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-10">
          {/* Header */}
          <div className="mb-8 max-w-2xl sm:mb-12">
            <p className="text-[12px] font-medium tracking-[-0.01em] text-[var(--landing-text-secondary)] sm:text-[12.5px]">
              Connected Learning Ecosystem
            </p>
            <h2 className="mt-2 text-[clamp(1.625rem,1.3rem+1.15vw,2.35rem)] font-[550] leading-[1.12] tracking-[-0.032em] text-[var(--landing-text-primary)]">
              <span className="text-[var(--landing-text-muted)]">
                From university syllabus to
              </span>{" "}
              exam-ready clarity.
            </h2>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--landing-text-secondary)] sm:text-[15.5px]">
              Select any stage in the workflow to inspect how academic materials
              connect across the platform.
            </p>
          </div>

          {/* Interactive 8-Stage Pipeline Selector */}
          <div
            role="tablist"
            aria-label="Learning workflow stages"
            className="flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-8 lg:gap-2 lg:overflow-visible lg:pb-0"
          >
            {stages.map((stage, idx) => {
              const isSelected = stage.id === activeStage.id;
              const Icon = stage.icon;
              return (
                <div
                  key={stage.id}
                  className="relative flex shrink-0 items-center lg:shrink"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(stage.id)}
                    className={`group flex min-h-[44px] w-auto items-center gap-2 rounded-[10px] border px-3 py-2 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:focus-visible:ring-white/40 lg:w-full lg:flex-col lg:items-start lg:gap-1.5 lg:p-3 ${
                      isSelected
                        ? "border-[#263B63]/40 bg-[var(--landing-surface)] text-[var(--landing-text-primary)] dark:border-[#4B74C4]/50 dark:bg-[#141720]"
                        : "border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] text-[var(--landing-text-secondary)] hover:border-[#C8CDD6] hover:bg-[var(--landing-surface)] hover:text-[var(--landing-text-primary)] dark:hover:border-[#383C46]"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-[family-name:var(--font-geist-mono),monospace] text-[10px] text-[var(--landing-text-muted)]">
                        {stage.step}
                      </span>
                      <Icon
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isSelected
                            ? "text-[#263B63] dark:text-[#7DA4EA]"
                            : "text-[var(--landing-text-muted)]"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="whitespace-nowrap text-[12.5px] font-medium tracking-[-0.01em] lg:text-[13px]">
                      {stage.label}
                    </span>
                  </button>

                  {idx < stages.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="mx-1 hidden h-px w-2 shrink-0 bg-[var(--landing-border)] lg:hidden"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Stage Details + Capabilities Index */}
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0.92, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 grid grid-cols-1 gap-5 rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] p-5 sm:p-7 lg:mt-5 lg:grid-cols-12 lg:gap-8"
          >
            {/* Stage Detail */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] font-medium text-[var(--landing-text-muted)]">
                    STAGE {activeStage.step} / 08
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                      activeStage.status === "Available"
                        ? "border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-700 dark:text-emerald-400"
                        : "border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] text-[var(--landing-text-muted)]"
                    }`}
                  >
                    {activeStage.status}
                  </span>
                </div>

                <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.025em] text-[var(--landing-text-primary)] sm:text-[22px]">
                  {activeStage.label}
                </h3>

                <p className="mt-2 text-[14.5px] font-medium leading-[1.55] text-[var(--landing-text-primary)]">
                  {activeStage.summary}
                </p>

                <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--landing-text-secondary)]">
                  {activeStage.detail}
                </p>
              </div>

              {activeStage.routeHref && activeStage.routeLabel && (
                <div className="mt-5">
                  <Link
                    href={activeStage.routeHref}
                    className="group inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-3.5 py-2 text-[13px] font-medium text-[var(--landing-text-primary)] transition-colors duration-150 hover:border-[#C8CDD6] hover:bg-[var(--landing-surface-elevated)] dark:hover:border-[#383C46]"
                  >
                    <span>{activeStage.routeLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              )}
            </div>

            {/* 6 Core Capabilities Grid */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 divide-y divide-[var(--landing-border)] overflow-hidden rounded-[10px] border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] sm:grid-cols-2 sm:divide-x">
                {capabilities.map((cap) => (
                  <div key={cap.title} className="p-3.5 sm:p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[13px] font-medium text-[var(--landing-text-primary)]">
                        {cap.title}
                      </p>
                      <span className="font-[family-name:var(--font-geist-mono),monospace] text-[10px] text-[var(--landing-text-muted)]">
                        {cap.status}
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] leading-[1.5] text-[var(--landing-text-secondary)]">
                      {cap.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
