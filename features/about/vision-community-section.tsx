import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const roadmapItems = [
  {
    status: "Active Now",
    title: "RGPV B.Tech Engineering",
    detail:
      "Common first year and 8 engineering branches with syllabus mapping, PYQs, and subject AI workspaces.",
  },
  {
    status: "Planned",
    title: "Additional Indian Universities",
    detail:
      "Expanding structured syllabus-to-PYQ mapping to universities such as AKTU and RTU.",
  },
  {
    status: "Planned",
    title: "School Education & Competitive Exams",
    detail:
      "Modular topic graphs adaptable beyond undergraduate engineering curricula.",
  },
  {
    status: "Planned",
    title: "Interactive Scientific Learning",
    detail:
      "Browser-native simulations and visual derivations building on our WebGL experiments.",
  },
];

const communityLinks = [
  { label: "Contact Us", href: "/contact", external: false },
  { label: "Meet the Creators", href: "/creators", external: false },
  { label: "Get Involved", href: "/creators", external: false },
  {
    label: "Partner With Us",
    href: "mailto:admin@hyperlearningtech.in?subject=Partnership%20Inquiry%20-%20Hyper%20Learning%20Tech",
    external: true,
  },
  {
    label: "Support Us",
    href: "mailto:admin@hyperlearningtech.in?subject=Supporting%20Hyper%20Learning%20Tech",
    external: true,
  },
  {
    label: "Join Our Community",
    href: "https://chat.whatsapp.com/GdDFUTaQfAV2Yns76O5bOC",
    external: true,
  },
];

export function VisionCommunitySection() {
  return (
    <section className="border-t border-[var(--landing-border)] bg-[var(--landing-background)] py-12 sm:py-20 lg:py-24 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Heading & Community Links */}
          <div className="lg:col-span-5">
            <p className="text-[12px] font-medium tracking-[-0.01em] text-[var(--landing-text-secondary)] sm:text-[12.5px]">
              Platform Vision &amp; Community
            </p>
            <h2 className="mt-2.5 text-[clamp(1.625rem,1.3rem+1.15vw,2.35rem)] font-[550] leading-[1.1] tracking-[-0.032em]">
              <span className="block text-[var(--landing-text-muted)]">
                Starting with RGPV.
              </span>
              <span className="block text-[var(--landing-text-primary)]">
                Building for everyone.
              </span>
            </h2>
            <p className="mt-3.5 text-[14.5px] leading-[1.62] text-[var(--landing-text-secondary)] sm:text-[15.5px]">
              We are focused on making RGPV engineering preparation thorough and
              dependable first—while shaping an open, modular foundation for
              broader academic communities next.
            </p>

            {/* Understated Functional Links */}
            <div className="mt-6 flex flex-wrap gap-2">
              {communityLinks.map((item) =>
                item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface)] px-3 py-1.5 text-[13px] font-medium text-[var(--landing-text-primary)] transition-colors duration-150 hover:border-[#C8CDD6] hover:bg-[var(--landing-surface-subtle)] dark:hover:border-[#383C46]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[var(--landing-text-muted)]"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface)] px-3 py-1.5 text-[13px] font-medium text-[var(--landing-text-primary)] transition-colors duration-150 hover:border-[#C8CDD6] hover:bg-[var(--landing-surface-subtle)] dark:hover:border-[#383C46]"
                  >
                    <span>{item.label}</span>
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Transparent Active vs Planned Roadmap List */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[var(--landing-border)] overflow-hidden rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)]">
              {roadmapItems.map((item) => {
                const isActive = item.status === "Active Now";
                return (
                  <div
                    key={item.title}
                    className="flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:p-5"
                  >
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--landing-text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-[1.58] text-[var(--landing-text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 self-start rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        isActive
                          ? "border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-700 dark:text-emerald-400"
                          : "border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] text-[var(--landing-text-muted)]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
