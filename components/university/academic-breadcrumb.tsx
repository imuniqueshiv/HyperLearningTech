import React from "react";
import Link from "next/link";
import { BookOpen, GraduationCap, Home } from "lucide-react";

export interface AcademicBreadcrumbItem {
  label: string;
  href?: string;
  icon?: "home" | "university" | "book";
}

interface AcademicBreadcrumbProps {
  branchLabel?: string;
  items?: AcademicBreadcrumbItem[];
}

function BreadcrumbIcon({ icon }: { icon?: "home" | "university" | "book" }) {
  if (icon === "home") {
    return (
      <Home
        className="h-3.5 w-3.5 shrink-0"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    );
  }
  if (icon === "university") {
    return (
      <GraduationCap
        className="h-3.5 w-3.5 shrink-0"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    );
  }
  if (icon === "book") {
    return (
      <BookOpen
        className="h-3.5 w-3.5 shrink-0"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    );
  }
  return null;
}

export function AcademicBreadcrumb({
  branchLabel,
  items,
}: AcademicBreadcrumbProps) {
  const trail: AcademicBreadcrumbItem[] = items ?? [
    { label: "Home", href: "/", icon: "home" },
    { label: "RGPV", href: "/rgpv", icon: "university" },
    { label: branchLabel ?? "" },
  ];

  return (
    <nav aria-label="Breadcrumb" className="mb-5 sm:mb-6">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] leading-snug text-[var(--landing-text-muted)]">
        {trail.map((item, idx) => {
          const isLast = idx === trail.length - 1;
          return (
            <React.Fragment key={`${item.label}-${idx}`}>
              {idx > 0 && (
                <li
                  aria-hidden="true"
                  className="select-none text-[var(--landing-text-muted)]/60"
                >
                  /
                </li>
              )}

              {isLast || !item.href ? (
                <li
                  aria-current={isLast ? "page" : undefined}
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--landing-text-primary)]"
                >
                  <BreadcrumbIcon icon={item.icon} />
                  <span>{item.label}</span>
                </li>
              ) : (
                <li>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[28px] items-center gap-1.5 rounded-sm transition-colors duration-150 hover:text-[var(--landing-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:focus-visible:ring-white/40"
                  >
                    <BreadcrumbIcon icon={item.icon} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
