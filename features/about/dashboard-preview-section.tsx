"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  FileText,
  LogIn,
  Sparkles,
  UserPlus,
} from "lucide-react";

const onboardingSteps = [
  {
    step: "01",
    title: "Create Account",
    detail: "Register once with Clerk authentication.",
  },
  {
    step: "02",
    title: "Verify Email",
    detail: "Secure session ownership before personalizing.",
  },
  {
    step: "03",
    title: "Select University",
    detail: "Lock curriculum context (starting with RGPV).",
  },
  {
    step: "04",
    title: "Select Branch & Semester",
    detail: "Filter automatically to your active semester courses.",
  },
  {
    step: "05",
    title: "Dashboard Ready",
    detail: "Direct shortcuts to syllabus, PYQs, and AI workspace.",
  },
];

const sampleHistory = [
  {
    subject: "Mathematics-III (BT-401)",
    meta: "RGPV · CSE · Semester 4",
    context: "Unit 2: Laplace Transform",
    href: "/rgpv/cse/semester-4/bt-401",
  },
  {
    subject: "Analysis & Design of Algorithms (CS-402)",
    meta: "RGPV · CSE · Semester 4",
    context: "June 2024 Question Paper",
    href: "/rgpv/cse/semester-4/cs-402",
  },
];

export function DashboardPreviewSection() {
  const [activeStep, setActiveStep] = useState(4);

  return (
    <section className="border-t border-[var(--landing-border)] bg-[var(--landing-background)] py-12 sm:py-20 lg:py-24 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="mb-8 max-w-2xl sm:mb-12">
          <p className="text-[12px] font-medium tracking-[-0.01em] text-[var(--landing-text-secondary)] sm:text-[12.5px]">
            Personalized Student Dashboard
          </p>
          <h2 className="mt-2 text-[clamp(1.625rem,1.3rem+1.15vw,2.35rem)] font-[550] leading-[1.12] tracking-[-0.032em] text-[var(--landing-text-primary)] sm:mt-2.5">
            <span className="text-[var(--landing-text-muted)]">
              Your semester workspace,
            </span>{" "}
            organized on sign-in.
          </h2>
          <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--landing-text-secondary)] sm:text-[15.5px]">
            Most study resources work immediately without an account. Creating a
            student profile adds branch filtering, saved progress, and quick
            semester navigation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Compact Onboarding Stepper */}
          <div className="flex flex-col justify-between rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] p-4 sm:p-6 lg:col-span-5">
            <div>
              <p className="font-[family-name:var(--font-geist-mono),monospace] text-[10.5px] uppercase tracking-[0.06em] text-[var(--landing-text-muted)]">
                Onboarding Flow
              </p>

              <ol className="mt-4 space-y-2">
                {onboardingSteps.map((item, idx) => {
                  const selected = idx === activeStep;
                  const completed = idx <= activeStep;
                  return (
                    <li key={item.step}>
                      <button
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        className={`flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 ${
                          selected
                            ? "border-[#263B63]/35 bg-[var(--landing-surface-subtle)] dark:border-[#4B74C4]/45"
                            : "border-transparent hover:bg-[var(--landing-surface-subtle)]/70"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-[family-name:var(--font-geist-mono),monospace] text-[10px] font-medium ${
                            completed
                              ? "border-[#263B63] bg-[#263B63] text-white dark:border-[#4B74C4] dark:bg-[#101D3A]"
                              : "border-[var(--landing-border)] text-[var(--landing-text-muted)]"
                          }`}
                        >
                          {completed ? (
                            <Check className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            item.step
                          )}
                        </span>
                        <div>
                          <p className="text-[13px] font-medium text-[var(--landing-text-primary)]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-[12px] text-[var(--landing-text-secondary)]">
                            {item.detail}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-[var(--landing-border)] pt-5">
              <Link
                href="/sign-up"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#17181C] px-3 py-2 text-[13px] font-medium text-[#FAFAFB] transition-colors duration-150 hover:bg-[#263B63] dark:bg-[#F1F1F3] dark:text-[#08090A] dark:hover:bg-white sm:min-h-[40px]"
              >
                <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Create Account</span>
              </Link>
              <Link
                href="/sign-in"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-3 py-2 text-[13px] font-medium text-[var(--landing-text-primary)] transition-colors duration-150 hover:border-[#C8CDD6] hover:bg-[var(--landing-surface-elevated)] dark:hover:border-[#383C46] sm:min-h-[40px]"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign In</span>
              </Link>
            </div>
          </div>

          {/* Right Realistic Compact Dashboard Preview (Clearly Labeled Sample Data) */}
          <div className="overflow-hidden rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-4 py-2.5 sm:px-5">
              <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] font-medium text-[var(--landing-text-secondary)]">
                /dashboard · SAMPLE STUDENT VIEW
              </span>
              <span className="rounded-full border border-[var(--landing-border)] bg-[var(--landing-surface)] px-2.5 py-0.5 font-[family-name:var(--font-geist-mono),monospace] text-[10px] text-[var(--landing-text-muted)]">
                Demonstration Data
              </span>
            </div>

            <div className="space-y-5 p-4 sm:p-6">
              {/* Sample Student Greeting */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] p-4">
                <div>
                  <p className="font-[family-name:var(--font-geist-mono),monospace] text-[10.5px] uppercase tracking-[0.06em] text-[var(--landing-text-muted)]">
                    Sample Profile · RGPV · CSE · Sem 4
                  </p>
                  <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.02em] text-[var(--landing-text-primary)]">
                    Welcome back, Student (Sample Demo)
                  </h3>
                </div>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface)] px-3 py-1.5 text-[12px] font-medium text-[var(--landing-text-primary)] transition-colors hover:border-[#C8CDD6] dark:hover:border-[#383C46]"
                >
                  <span>Open Dashboard</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>

              {/* Sample Study History */}
              <div>
                <p className="mb-2.5 font-[family-name:var(--font-geist-mono),monospace] text-[10.5px] uppercase tracking-[0.06em] text-[var(--landing-text-muted)]">
                  Sample Recent Activity
                </p>
                <div className="divide-y divide-[var(--landing-border)] overflow-hidden rounded-[10px] border border-[var(--landing-border)]">
                  {sampleHistory.map((row) => (
                    <Link
                      key={row.subject}
                      href={row.href}
                      className="flex flex-wrap items-center justify-between gap-2 bg-[var(--landing-surface)] px-4 py-3 transition-colors duration-150 hover:bg-[var(--landing-surface-subtle)]"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-medium text-[var(--landing-text-primary)]">
                          {row.subject}
                        </p>
                        <p className="mt-0.5 text-[12px] text-[var(--landing-text-muted)]">
                          {row.meta} · {row.context}
                        </p>
                      </div>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[var(--landing-text-muted)]"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Quick Navigation Shortcuts */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: "Syllabus", href: "/subjects", icon: BookOpen },
                  { label: "RGPV PYQs", href: "/rgpv", icon: FileText },
                  { label: "AI Workspace", href: "/rgpv", icon: Sparkles },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex flex-col items-start gap-1.5 rounded-[10px] border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] p-3 text-[12.5px] font-medium text-[var(--landing-text-primary)] transition-colors duration-150 hover:border-[#C8CDD6] hover:bg-[var(--landing-surface-elevated)] dark:hover:border-[#383C46]"
                  >
                    <item.icon
                      className="h-4 w-4 text-[var(--landing-text-secondary)]"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
