import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SemesterRowProps {
  num: string;
  title: string;
  description: string;
  href: string;
  subjectCount?: number;
}

export function SemesterRow({
  num,
  title,
  description,
  href,
  subjectCount,
}: SemesterRowProps) {
  return (
    <Link
      prefetch={false}
      href={href}
      className="group flex min-h-[68px] items-center justify-between gap-3.5 px-4 py-3.5 transition-colors duration-200 hover:bg-[var(--landing-surface-elevated)] active:bg-[var(--landing-surface-subtle)] dark:active:bg-[#1B1F26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#263B63]/45 dark:focus-visible:ring-[#4D77C4]/55 sm:px-5 sm:py-4"
    >
      <div className="flex min-w-0 items-start gap-3">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--landing-border)] bg-[var(--landing-surface-elevated)] font-[family-name:var(--font-geist-mono),monospace] text-[11.5px] font-medium text-[var(--landing-text-secondary)] transition-colors duration-150 group-hover:border-[#263B63]/45 group-hover:text-[var(--landing-text-primary)] dark:group-hover:border-[#383E48]">
          {num}
        </span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h3 className="text-[14.5px] font-[560] leading-tight tracking-[-0.015em] text-[var(--landing-text-primary)]">
              {title}
            </h3>
            {typeof subjectCount === "number" && subjectCount > 0 && (
              <span className="font-[family-name:var(--font-geist-mono),monospace] text-[11px] text-[var(--landing-text-muted)]">
                · {subjectCount} {subjectCount === 1 ? "subject" : "subjects"}
              </span>
            )}
          </div>
          <p className="mt-1 text-[12.5px] leading-[1.48] text-[var(--landing-text-secondary)]">
            {description}
          </p>
        </div>
      </div>

      <ArrowRight
        className="h-4 w-4 shrink-0 text-[var(--landing-text-muted)] transition-all duration-150 motion-safe:group-hover:translate-x-[2.5px] group-hover:text-[var(--landing-text-primary)]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </Link>
  );
}
