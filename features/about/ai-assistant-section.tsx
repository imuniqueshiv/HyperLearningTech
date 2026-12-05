"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  FileText,
  Sparkles,
} from "lucide-react";

interface ScriptedMessage {
  role: "user" | "assistant";
  text: string;
  formulaOrSnippet?: string;
  rubricPoints?: string[];
}

interface DemoTrack {
  id: string;
  label: string;
  subjectCode: string;
  unit: string;
  topic: string;
  description: string;
  relatedPyqs: string[];
  messages: ScriptedMessage[];
}

const demoTracks: DemoTrack[] = [
  {
    id: "topic-learning",
    label: "Topic Explanations",
    subjectCode: "RGPV CS-402 / OS",
    unit: "Unit 2 · Deadlocks",
    topic: "Deadlock Conditions & Recovery",
    description:
      "Concise concept breakdowns structured around official syllabus units and frequently examined definitions.",
    relatedPyqs: [
      "Explain the four Coffman necessary conditions for deadlock. (June 2024 · 7M)",
      "Compare deadlock prevention and avoidance using Banker's algorithm. (Dec 2023 · 10M)",
    ],
    messages: [
      {
        role: "user",
        text: "Summarize the 4 Coffman conditions for deadlock and how prevention breaks each one.",
      },
      {
        role: "assistant",
        text: "A deadlock occurs only when all four conditions hold simultaneously. Prevention breaks at least one necessary condition by design:",
        rubricPoints: [
          "Mutual Exclusion — share read-only resources rather than locking exclusively.",
          "Hold & Wait — require a process to request all resources upfront or release held locks.",
          "No Preemption — allow preempting held resources when a new request blocks.",
          "Circular Wait — enforce a strict global numbering order for resource requests.",
        ],
      },
    ],
  },
  {
    id: "follow-ups",
    label: "Follow-Up Clarity",
    subjectCode: "RGPV CS-403 / DBMS",
    unit: "Unit 3 · Normalization",
    topic: "2NF vs 3NF Dependency Removal",
    description:
      "Ask natural follow-up questions to turn abstract definitions into concrete schema decompositions.",
    relatedPyqs: [
      "Differentiate 2NF and 3NF with functional dependency examples. (Dec 2024 · 7M)",
    ],
    messages: [
      {
        role: "user",
        text: "What is the practical difference between 2NF and 3NF?",
      },
      {
        role: "assistant",
        text: "2NF eliminates partial dependencies (a non-key attribute depending on part of a composite primary key). 3NF goes one step further and eliminates transitive dependencies (a non-key attribute depending on another non-key attribute).",
      },
      {
        role: "user",
        text: "Show a quick SQL table split example for 3NF.",
      },
      {
        role: "assistant",
        text: "Separate department attributes into their own table so Dept_Name depends only on Dept_ID:",
        formulaOrSnippet:
          "Departments(Dept_ID PK, Dept_Name)\nEmployees(Emp_ID PK, Dept_ID FK)",
      },
    ],
  },
  {
    id: "exam-framing",
    label: "Exam Answer Structure",
    subjectCode: "RGPV CS-502 / CN",
    unit: "Unit 1 · Network Models",
    topic: "OSI 7-Layer Reference Model",
    description:
      "Frame answers around mark distribution—definitions, layer diagram, protocols, and duties.",
    relatedPyqs: [
      "Explain functions and protocols of all 7 layers of the OSI model. (June 2024 · 10M)",
    ],
    messages: [
      {
        role: "user",
        text: "Outline a crisp 10-mark exam answer structure for the OSI Reference Model.",
      },
      {
        role: "assistant",
        text: "Allocate space cleanly across four parts so evaluators can scan every scoring criterion:",
        rubricPoints: [
          "1. Definition & Purpose (1.5M) — ISO layered abstraction separating hardware from application logic.",
          "2. Neat 7-Layer Stack Diagram (2.5M) — Physical up to Application with PDU names (Bits, Frames, Packets, Segments).",
          "3. Layer-by-Layer Responsibilities (4.5M) — concise role + 1 protocol per layer.",
          "4. Encapsulation Summary (1.5M) — header addition top-down on sender side.",
        ],
      },
    ],
  },
];

export function AiAssistantSection() {
  const [activeId, setActiveId] = useState(demoTracks[0].id);
  const track = demoTracks.find((t) => t.id === activeId) ?? demoTracks[0];

  return (
    <section className="border-t border-[var(--landing-border)] bg-[var(--landing-background)] py-12 sm:py-20 lg:py-24 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="mb-8 max-w-2xl sm:mb-12">
          <p className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[-0.01em] text-[var(--landing-text-secondary)] sm:text-[12.5px]">
            <BrainCircuit className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>AI Learning Assistant</span>
          </p>
          <h2 className="mt-2 text-[clamp(1.625rem,1.3rem+1.15vw,2.35rem)] font-[550] leading-[1.12] tracking-[-0.032em] text-[var(--landing-text-primary)] sm:mt-2.5">
            <span className="text-[var(--landing-text-muted)]">
              Context-aware guidance,
            </span>{" "}
            structured for exams.
          </h2>
          <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--landing-text-secondary)] sm:text-[15.5px]">
            Explore how Hyper AI pairs syllabus topics, follow-up reasoning, and
            related university questions inside one workspace.
          </p>
        </div>

        {/* Mode Tabs on Mobile + Split Layout on Desktop */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
          {/* Mode Selector Column */}
          <div className="flex flex-nowrap gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
            {demoTracks.map((item) => {
              const isSelected = item.id === track.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-pressed={isSelected}
                  className={`shrink-0 rounded-[10px] border p-3.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:focus-visible:ring-white/40 lg:w-full lg:p-4 ${
                    isSelected
                      ? "border-[#263B63]/40 bg-[var(--landing-surface)] dark:border-[#4B74C4]/50 dark:bg-[#141720]"
                      : "border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] hover:border-[#C8CDD6] hover:bg-[var(--landing-surface)] dark:hover:border-[#383C46]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-medium text-[var(--landing-text-primary)]">
                      {item.label}
                    </span>
                    <Sparkles
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected
                          ? "text-[#263B63] dark:text-[#7DA4EA]"
                          : "text-[var(--landing-text-muted)]"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 hidden text-[12.5px] leading-[1.5] text-[var(--landing-text-secondary)] lg:block">
                    {item.description}
                  </p>
                  <p className="mt-1.5 font-[family-name:var(--font-geist-mono),monospace] text-[10.5px] text-[var(--landing-text-muted)]">
                    {item.unit}
                  </p>
                </button>
              );
            })}

            <div className="hidden pt-2 lg:block">
              <Link
                href="/rgpv"
                className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--landing-text-primary)] hover:underline"
              >
                <span>Open live subject AI workspaces on RGPV Hub</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Realistic Workspace Transcript Panel */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)]">
              {/* Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-4 py-2.5 sm:px-5">
                <div className="flex min-w-0 items-center gap-2 text-[12px]">
                  <BookOpen
                    className="h-3.5 w-3.5 shrink-0 text-[var(--landing-text-muted)]"
                    aria-hidden="true"
                  />
                  <span className="truncate font-medium text-[var(--landing-text-primary)]">
                    {track.subjectCode} · {track.topic}
                  </span>
                </div>
                <span className="rounded-full border border-[var(--landing-border)] bg-[var(--landing-surface)] px-2.5 py-0.5 font-[family-name:var(--font-geist-mono),monospace] text-[10.5px] text-[var(--landing-text-muted)]">
                  Scripted Demonstration · Offline Preview
                </span>
              </div>

              {/* Conversation Thread */}
              <div className="space-y-4 p-4 sm:p-6">
                {track.messages.map((msg, idx) =>
                  msg.role === "user" ? (
                    <div key={idx} className="flex justify-end">
                      <div className="max-w-[88%] rounded-[10px] border border-[#263B63]/20 bg-[var(--landing-accent-subtle)] px-3.5 py-2.5 text-[13px] font-medium leading-[1.55] text-[var(--landing-text-primary)] dark:border-[#4B74C4]/30 sm:max-w-[78%]">
                        {msg.text}
                      </div>
                    </div>
                  ) : (
                    <div
                      key={idx}
                      className="rounded-[10px] border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] p-3.5 sm:p-4"
                    >
                      <div className="mb-1.5 flex items-center gap-2">
                        <BrainCircuit
                          className="h-3.5 w-3.5 text-[#263B63] dark:text-[#7DA4EA]"
                          aria-hidden="true"
                        />
                        <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] font-medium text-[var(--landing-text-muted)]">
                          Hyper AI · Syllabus Context
                        </span>
                      </div>

                      <p className="text-[13.5px] leading-[1.6] text-[var(--landing-text-secondary)]">
                        {msg.text}
                      </p>

                      {msg.rubricPoints && (
                        <ul className="mt-3 space-y-1.5 border-t border-[var(--landing-border)] pt-3">
                          {msg.rubricPoints.map((pt) => (
                            <li
                              key={pt}
                              className="text-[12.5px] leading-[1.5] text-[var(--landing-text-primary)]"
                            >
                              {pt}
                            </li>
                          ))}
                        </ul>
                      )}

                      {msg.formulaOrSnippet && (
                        <pre className="mt-3 overflow-x-auto rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface)] px-3 py-2 font-[family-name:var(--font-geist-mono),monospace] text-[12px] leading-[1.55] text-[var(--landing-text-primary)]">
                          <code>{msg.formulaOrSnippet}</code>
                        </pre>
                      )}
                    </div>
                  )
                )}

                {/* Related PYQs Strip */}
                <div className="rounded-[10px] border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] p-3.5">
                  <div className="flex items-center gap-2 font-[family-name:var(--font-geist-mono),monospace] text-[10.5px] uppercase tracking-[0.06em] text-[var(--landing-text-muted)]">
                    <FileText className="h-3 w-3" aria-hidden="true" />
                    <span>Related Mapped PYQs</span>
                  </div>
                  <ul className="mt-2 space-y-1.5">
                    {track.relatedPyqs.map((pyq) => (
                      <li
                        key={pyq}
                        className="text-[12.5px] leading-[1.5] text-[var(--landing-text-secondary)]"
                      >
                        {pyq}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
