"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  GraduationCap,
  ArrowRight,
  Search,
  Clock,
  ChevronDown,
} from "lucide-react";

export const universities = [
  {
    id: "rgpv",
    name: "RGPV",
    fullName: "Rajiv Gandhi Proudyogiki Vishwavidyalaya",
    description:
      "Access syllabus, AI-generated notes, mapped PYQs, and exam preparation resources for engineering programs.",
    branches: ["AIML", "CSE", "CSIT", "CY", "IT"],
    status: "Available",
    href: "/rgpv",
  },
  {
    id: "coming-soon-1",
    name: "AKTU",
    fullName: "Dr. A.P.J. Abdul Kalam Technical University",
    description:
      "Future expansion planned with syllabus mapping, PYQs, and AI-powered learning resources.",
    branches: ["CSE", "IT", "ECE", "ME", "CE"],
    status: "Coming Soon",
    href: "#",
  },
  {
    id: "coming-soon-2",
    name: "RTU",
    fullName: "Rajasthan Technical University",
    description:
      "Planned support for engineering students with AI-assisted learning workflows.",
    branches: ["CSE", "AI/ML", "IT", "EE", "ME"],
    status: "Coming Soon",
    href: "#",
  },
];

const rgpvModules = [
  {
    index: "01",
    title: "Syllabus-mapped PYQs",
    detail: "Past papers indexed directly to units and topics",
  },
  {
    index: "02",
    title: "AI-powered answers & notes",
    detail: "Structured explanations built for semester exams",
  },
  {
    index: "03",
    title: "Topic-wise explanations",
    detail: "Focused breakdowns without scattered PDFs",
  },
  {
    index: "04",
    title: "Instant AI guidance",
    detail: "Immediate clarity on concepts and derivations",
  },
];

export default function Universities() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showMobileModules, setShowMobileModules] = useState(false);

  useEffect(() => {
    const handleSearch = (e: CustomEvent<string>) => {
      setSearchQuery(e.detail);
    };
    window.addEventListener("university-search", handleSearch as EventListener);
    return () =>
      window.removeEventListener(
        "university-search",
        handleSearch as EventListener
      );
  }, []);

  const filteredUniversities = universities.filter((uni) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      uni.name.toLowerCase().includes(query) ||
      uni.fullName.toLowerCase().includes(query) ||
      uni.description.toLowerCase().includes(query) ||
      uni.branches.some((branch) => branch.toLowerCase().includes(query))
    );
  });

  const availableUniversities = filteredUniversities.filter(
    (uni) => uni.status === "Available"
  );
  const upcomingUniversities = filteredUniversities.filter(
    (uni) => uni.status !== "Available"
  );

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative border-t border-[var(--landing-border)] bg-[var(--landing-background)] py-11 sm:py-20 lg:py-24 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
        <div
          id="Universities"
          className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-10 scroll-mt-[84px]"
        >
          {/* Editorial Header */}
          <motion.div
            initial={{ opacity: 0.99, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-7 max-w-2xl sm:mb-12"
          >
            <p className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[-0.01em] text-[var(--landing-text-secondary)] sm:text-[12.5px]">
              <GraduationCap
                className="h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>University Support</span>
            </p>

            <h2 className="mt-2 text-[clamp(1.625rem,1.35rem+1.2vw,2.5rem)] font-[550] leading-[1.1] tracking-[-0.032em] sm:mt-2.5">
              <span className="block text-[var(--landing-text-muted)]">
                One platform.
              </span>
              <span className="block text-[var(--landing-text-primary)]">
                Every university.
              </span>
            </h2>

            <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--landing-text-secondary)] sm:mt-3 sm:text-[16px]">
              Starting with RGPV. Building for universities across India.
            </p>
          </motion.div>

          {filteredUniversities.length > 0 ? (
            <div className="space-y-4 sm:space-y-5">
              {/* Featured Available University (RGPV) */}
              {availableUniversities.map((university) => (
                <motion.div
                  key={university.id}
                  initial={{ opacity: 0.99, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="rounded-[12px] border border-[#D4D8E0] bg-[var(--landing-surface)] transition-colors duration-200 hover:border-[#BFC6D2] dark:border-[#2B3038] dark:hover:border-[#383E48]"
                >
                  <div className="grid grid-cols-1 gap-4 p-4 sm:gap-7 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                    {/* Left Primary Column */}
                    <div className="lg:col-span-7">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] p-1 sm:h-11 sm:w-11 sm:p-1.5">
                            <Image
                              src="/RGPVLOGO.png"
                              alt="Rajiv Gandhi Proudyogiki Vishwavidyalaya"
                              width={40}
                              height={40}
                              className="h-7 w-7 object-contain sm:h-8 sm:w-8"
                            />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-[18px] font-semibold leading-tight tracking-[-0.025em] text-[var(--landing-text-primary)] sm:text-[22px]">
                              {university.name}
                            </h3>
                            <p className="mt-0.5 text-[12px] font-medium leading-snug text-[var(--landing-text-muted)] sm:text-[13px]">
                              {university.fullName}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400 sm:px-2.5 sm:py-1 sm:text-[11.5px]">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                            aria-hidden="true"
                          />
                          Available
                        </span>
                      </div>

                      <p className="mt-3.5 max-w-[60ch] text-[13.5px] leading-[1.6] text-[var(--landing-text-secondary)] sm:mt-5 sm:text-[15px] sm:leading-[1.65]">
                        Master your RGPV engineering subjects with{" "}
                        <span className="font-medium text-[var(--landing-text-primary)]">
                          syllabus-mapped PYQs
                        </span>
                        ,{" "}
                        <span className="font-medium text-[var(--landing-text-primary)]">
                          AI-powered answers and notes
                        </span>
                        ,{" "}
                        <span className="font-medium text-[var(--landing-text-primary)]">
                          topic-wise explanations
                        </span>{" "}
                        and{" "}
                        <span className="font-medium text-[var(--landing-text-primary)]">
                          instant AI guidance
                        </span>
                        . Less time searching. More time mastering.
                      </p>

                      <div className="mt-3.5 flex flex-wrap items-center gap-1.5 sm:mt-5 sm:gap-2">
                        {university.branches.map((branch) => (
                          <span
                            key={branch}
                            className="rounded-md border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-2 py-0.5 font-[family-name:var(--font-geist-mono),monospace] text-[10.5px] font-medium text-[var(--landing-text-secondary)] sm:px-2.5 sm:py-1 sm:text-[11.5px]"
                          >
                            {branch}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 sm:mt-6">
                        <Link
                          href={university.href}
                          aria-label="RGPV Engineering Hub"
                          className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#17181C] px-4 py-2 text-[13.5px] font-medium text-[#FAFAFB] transition-colors duration-200 hover:bg-[#263B63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:bg-[#F5F7FA] dark:text-[#050607] dark:hover:bg-white dark:focus-visible:ring-white/40 sm:min-h-[40px] sm:w-auto"
                        >
                          <span>RGPV Engineering Hub</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>

                    {/* Right Structured Workflow Index (collapsible on mobile, always open on sm+) */}
                    <div className="lg:col-span-5">
                      <button
                        type="button"
                        onClick={() => setShowMobileModules((prev) => !prev)}
                        aria-expanded={showMobileModules}
                        aria-controls="rgpv-modules-list"
                        className="flex min-h-[40px] w-full items-center justify-between rounded-[10px] border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-3.5 py-2 text-left text-[12.5px] font-medium text-[var(--landing-text-primary)] sm:hidden"
                      >
                        <span>Included RGPV learning tools</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[var(--landing-text-muted)] transition-transform duration-200 ${
                            showMobileModules ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <div
                        id="rgpv-modules-list"
                        className={`${
                          showMobileModules ? "mt-2 block" : "hidden"
                        } overflow-hidden rounded-[10px] border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] divide-y divide-[var(--landing-border)] sm:mt-0 sm:block`}
                      >
                        {rgpvModules.map((mod) => (
                          <div
                            key={mod.index}
                            className="flex items-start gap-3 px-3.5 py-2.5 sm:px-4 sm:py-3"
                          >
                            <span className="mt-0.5 font-[family-name:var(--font-geist-mono),monospace] text-[11px] font-medium text-[var(--landing-text-muted)]">
                              {mod.index}
                            </span>
                            <div className="min-w-0">
                              <p className="text-[12.5px] font-medium text-[var(--landing-text-primary)] sm:text-[13px]">
                                {mod.title}
                              </p>
                              <p className="mt-0.5 text-[11.5px] text-[var(--landing-text-muted)] sm:text-[12px]">
                                {mod.detail}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Upcoming Universities Grid */}
              {upcomingUniversities.length > 0 && (
                <div className="grid grid-cols-1 gap-3.5 sm:gap-5 md:grid-cols-2">
                  {upcomingUniversities.map((university) => (
                    <motion.div
                      key={university.id}
                      initial={{ opacity: 0.99, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      viewport={{ once: true, amount: 0.2 }}
                      className="flex flex-col justify-between rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] p-4 transition-colors duration-200 hover:border-[#CFD5DF] dark:hover:border-[#383E48] sm:p-6 md:h-full"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] text-[var(--landing-text-secondary)] sm:h-10 sm:w-10">
                              <GraduationCap
                                className="h-4 w-4 sm:h-5 sm:w-5"
                                aria-hidden="true"
                              />
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-[18px] font-semibold leading-tight tracking-[-0.02em] text-[var(--landing-text-primary)]">
                                {university.name}
                              </h3>
                              <p className="mt-0.5 text-[12px] font-medium leading-snug text-[var(--landing-text-muted)] sm:text-[12.5px]">
                                {university.fullName}
                              </p>
                            </div>
                          </div>

                          <span className="inline-flex shrink-0 items-center rounded-full border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--landing-text-muted)] sm:px-2.5 sm:text-[11.5px]">
                            {university.status}
                          </span>
                        </div>

                        <p className="mt-3 text-[13px] leading-[1.55] text-[var(--landing-text-secondary)] sm:mt-4 sm:text-[14px] sm:leading-[1.6]">
                          {university.description}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4">
                          {university.branches.map((branch) => (
                            <span
                              key={branch}
                              className="rounded-md border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-2 py-0.5 font-[family-name:var(--font-geist-mono),monospace] text-[10.5px] font-medium text-[var(--landing-text-muted)] sm:text-[11px]"
                            >
                              {branch}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3.5 flex items-center gap-2 border-t border-[var(--landing-border)] pt-3 text-[12px] font-medium text-[var(--landing-text-muted)] sm:mt-6 sm:pt-4 sm:text-[12.5px]">
                        <Clock
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          Planned expansion · Syllabus &amp; PYQ mapping
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] py-10 text-center sm:py-12">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] sm:h-11 sm:w-11">
                <Search
                  className="h-5 w-5 text-[var(--landing-text-muted)]"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-[16px] font-semibold text-[var(--landing-text-primary)]">
                No universities found
              </h3>
              <p className="mt-1 text-[13.5px] text-[var(--landing-text-secondary)]">
                Try adjusting your search query in the navbar.
              </p>
            </div>
          )}
        </div>
      </section>
    </MotionConfig>
  );
}
