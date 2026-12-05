import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Compass,
  BookOpen,
  FileText,
  Sparkles,
  Layers3,
} from "lucide-react";

const ecosystemNodes = [
  {
    code: "01",
    label: "Syllabus Maps",
    meta: "549 branch-semester mappings",
    icon: Layers3,
  },
  {
    code: "02",
    label: "Topic Breakdowns",
    meta: "1,931 structured units",
    icon: BookOpen,
  },
  {
    code: "03",
    label: "Verified PYQs",
    meta: "441 papers · 3,517 questions",
    icon: FileText,
  },
  {
    code: "04",
    label: "AI Guidance",
    meta: "Subject-scoped explanations",
    icon: Sparkles,
  },
];

export function AboutHero() {
  return (
    <section className="relative overflow-clip bg-[var(--landing-background)] pt-8 pb-12 sm:pt-9 sm:pb-16 lg:pt-11 lg:pb-20 xl:pt-12 min-[1440px]:pt-14 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
      {/* Subtle Midnight-Blue Atmospheric Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute right-[-8%] top-[-120px] h-[500px] w-[680px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(38,59,99,0.065)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(18,40,74,0.34)_0%,transparent_68%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Editorial Identity */}
          <div className="lg:col-span-7">
            <p className="hero-rise-1 inline-flex items-center gap-2 text-[12px] font-medium tracking-[-0.01em] text-[#626670] dark:text-[#B7BCC6] sm:text-[12.5px]">
              <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>About HyperLearningTech</span>
            </p>

            <h1 className="hero-rise-1 mt-2.5 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif] text-[clamp(2rem,1.5rem+1.7vw,3.1rem)] font-[525] leading-[1.06] tracking-[-0.042em]">
              <span className="block text-[#626670] dark:text-[#B7BCC6]">
                Education shouldn&apos;t
              </span>
              <span className="block pb-[0.04em] font-[Georgia,'Times_New_Roman',serif] text-[1.24em] font-normal italic leading-[1.06] tracking-[-0.032em] text-[#17181C] dark:text-[#F5F7FA]">
                be complicated.
              </span>
            </h1>

            <p className="hero-rise-2 mt-4 max-w-[58ch] text-[15px] font-[430] leading-[1.6] tracking-[-0.01em] text-[var(--landing-text-secondary)] sm:text-[16.5px]">
              Students shouldn&apos;t spend more time finding resources than
              actually learning. We&apos;re building one connected platform that
              brings knowledge, guidance and academic preparation together.
            </p>

            <div className="hero-rise-3 mt-6 flex flex-nowrap items-center gap-2 sm:gap-3">
              <Link
                href="/rgpv"
                className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#17181C] px-3.5 py-2.5 text-[13px] font-medium text-[#FAFAFB] transition-colors duration-200 hover:bg-[#263B63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:bg-[#F5F7FA] dark:text-[#050607] dark:hover:bg-white dark:focus-visible:ring-white/40 sm:min-h-[42px] sm:gap-2 sm:px-5 sm:text-[14px]"
              >
                <span>Explore Platform</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/creators"
                className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-transparent px-3 py-2.5 text-[13px] font-medium text-[var(--landing-text-secondary)] transition-colors duration-200 hover:border-[var(--landing-border)] hover:bg-[var(--landing-surface)] hover:text-[var(--landing-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:focus-visible:ring-white/40 sm:min-h-[42px] sm:px-3.5 sm:text-[14px]"
              >
                <span>Meet the Creators</span>
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 opacity-75 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Lightweight Ecosystem Architecture Diagram */}
          <div className="hero-workspace-reveal lg:col-span-5">
            <div className="overflow-hidden rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)]">
              <div className="flex items-center justify-between border-b border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-4 py-2.5">
                <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] font-medium text-[var(--landing-text-secondary)]">
                  CONNECTED ARCHITECTURE
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
                  RGPV Live
                </span>
              </div>

              <div className="divide-y divide-[var(--landing-border)]">
                {ecosystemNodes.map((node, index) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.code}
                      className="flex items-center justify-between gap-3 px-4 py-3 transition-colors duration-150 hover:bg-[var(--landing-surface-subtle)]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] text-[var(--landing-text-muted)]">
                          {node.code}
                        </span>
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] text-[var(--landing-text-secondary)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-medium text-[var(--landing-text-primary)]">
                            {node.label}
                          </p>
                          <p className="truncate text-[12px] text-[var(--landing-text-muted)]">
                            {node.meta}
                          </p>
                        </div>
                      </div>

                      {/* Subtle animated signal line on active connections */}
                      <svg
                        width="32"
                        height="12"
                        viewBox="0 0 32 12"
                        fill="none"
                        className="hidden shrink-0 text-[#263B63] dark:text-[#6B93DF] sm:block"
                        aria-hidden="true"
                      >
                        <path
                          d="M0 6H28"
                          stroke="currentColor"
                          strokeOpacity="0.22"
                          strokeWidth="1.25"
                        />
                        <path
                          d="M0 6H28"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          className="animate-pulse-line"
                          style={{ animationDelay: `${index * 350}ms` }}
                        />
                        <circle cx="29" cy="6" r="2" fill="currentColor" />
                      </svg>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-t border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-4 py-2.5 font-[family-name:var(--font-geist-mono),monospace] text-[11px] text-[var(--landing-text-muted)]">
                <span>One unified study workflow</span>
                <span>9 active tracks</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
