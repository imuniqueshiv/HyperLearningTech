"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  BookOpen,
  Box,
  Compass,
  FileQuestion,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Search,
  Sparkles,
} from "lucide-react";
import { HERO_SCENES } from "./demo-data";
import type { HeroSceneId } from "./types";

interface WorkspaceSidebarProps {
  activeSceneId: HeroSceneId;
  onSelectScene: (id: HeroSceneId) => void;
}

interface SidebarNavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  sceneId?: HeroSceneId;
  href?: string;
  badge?: string;
}

const PRIMARY_ITEMS: readonly SidebarNavItem[] = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard,
    sceneId: "algorithm",
  },
  {
    id: "universities",
    label: "Universities",
    icon: GraduationCap,
    href: "/#Universities",
    badge: "RGPV",
  },
];

const MODULE_ITEMS: readonly SidebarNavItem[] = [
  {
    id: "syllabus",
    label: "Syllabus",
    icon: Compass,
    sceneId: "notes",
  },
  {
    id: "study-notes",
    label: "Study Notes",
    icon: BookOpen,
    sceneId: "notes",
  },
  {
    id: "pyqs",
    label: "Previous Year Questions",
    icon: FileQuestion,
    sceneId: "pyq",
  },
  {
    id: "visual-learning",
    label: "Visual Learning",
    icon: FileText,
    sceneId: "algorithm",
  },
  {
    id: "ai-assistant",
    label: "AI Assistant",
    icon: Sparkles,
    sceneId: "ai",
  },
  {
    id: "lab-3d",
    label: "Interactive 3D Lab",
    icon: Box,
    sceneId: "scientific",
  },
];

export function WorkspaceSidebar({
  activeSceneId,
  onSelectScene,
}: WorkspaceSidebarProps) {
  const [query, setQuery] = useState("");
  const [preferredNotesItem, setPreferredNotesItem] = useState<
    "syllabus" | "study-notes"
  >("study-notes");

  const normalizedQuery = query.trim().toLowerCase();
  const matches = (label: string) =>
    !normalizedQuery || label.toLowerCase().includes(normalizedQuery);

  return (
    <aside
      aria-label="Learning workspace navigation"
      className="hidden w-[184px] shrink-0 flex-col justify-between border-r border-[var(--hero-border)] bg-[var(--hero-surface-subtle)] p-2.5 md:flex lg:w-[212px]"
    >
      <div className="space-y-3">
        {/* Brand Header */}
        <div className="flex items-center justify-between px-1.5 py-1">
          <div className="flex min-w-0 items-center gap-2">
            <Image
              src="/hl-logo.png"
              alt="HyperLearningTech"
              width={18}
              height={18}
              className="h-[18px] w-[18px] shrink-0 object-contain dark:hidden"
            />
            <Image
              src="/hl-logo-dark.png"
              alt="HyperLearningTech"
              width={18}
              height={18}
              className="hidden h-[18px] w-[18px] shrink-0 object-contain dark:block"
            />
            <span className="truncate text-[12px] font-semibold tracking-tight text-[var(--hero-text-primary)]">
              HyperLearningTech
            </span>
          </div>
          <span className="rounded border border-[var(--hero-border)] bg-[var(--hero-surface)] px-1.5 py-0.5 font-mono text-[9px] text-[var(--hero-text-muted)]">
            V8
          </span>
        </div>

        {/* Compact Search */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-[var(--hero-text-muted)]"
            aria-hidden={true}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search workspace…"
            aria-label="Filter workspace modules"
            className="w-full rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] py-1.5 pl-7 pr-2 text-[11px] text-[var(--hero-text-primary)] placeholder:text-[var(--hero-text-muted)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--hero-accent-ring)]"
          />
        </div>

        {/* Primary Links */}
        <nav aria-label="Workspace sections" className="space-y-0.5">
          {PRIMARY_ITEMS.filter((item) => matches(item.label)).map((item) => {
            const Icon = item.icon;
            if (item.href) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="flex items-center justify-between rounded-md px-2 py-1.5 text-[11.5px] font-medium text-[var(--hero-text-secondary)] transition-colors hover:bg-[var(--hero-surface-elevated)] hover:text-[var(--hero-text-primary)]"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-[var(--hero-text-muted)]"
                      aria-hidden={true}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge && (
                    <span className="rounded bg-[var(--hero-surface-elevated)] px-1.5 py-0.5 font-mono text-[9px] text-[var(--hero-text-muted)]">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => item.sceneId && onSelectScene(item.sceneId)}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11.5px] font-medium text-[var(--hero-text-secondary)] transition-colors hover:bg-[var(--hero-surface-elevated)] hover:text-[var(--hero-text-primary)]"
              >
                <Icon
                  className="h-3.5 w-3.5 shrink-0 text-[var(--hero-text-muted)]"
                  aria-hidden={true}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Learning Modules */}
        <div className="space-y-1 pt-1">
          <div className="px-2 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[var(--hero-text-muted)]">
            Modules
          </div>
          <div
            className="space-y-0.5"
            role="group"
            aria-label="Learning modules"
          >
            {MODULE_ITEMS.filter((item) => matches(item.label)).map((item) => {
              const Icon = item.icon;
              const highlighted =
                activeSceneId === "notes"
                  ? item.id === preferredNotesItem
                  : item.sceneId === activeSceneId;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === "syllabus" || item.id === "study-notes") {
                      setPreferredNotesItem(item.id);
                    }
                    if (item.sceneId) onSelectScene(item.sceneId);
                  }}
                  aria-current={highlighted ? "true" : undefined}
                  className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--hero-accent-ring)] ${
                    highlighted
                      ? "bg-[var(--hero-accent-subtle)] text-[var(--hero-text-primary)] shadow-[inset_2px_0_0_#4B74C4]"
                      : "text-[var(--hero-text-secondary)] hover:bg-[var(--hero-surface-elevated)] hover:text-[var(--hero-text-primary)]"
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 ${
                      highlighted
                        ? "text-[var(--hero-accent)] dark:text-[#9BB8EC]"
                        : "text-[var(--hero-text-muted)]"
                    }`}
                    aria-hidden={true}
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Active Course Pill */}
      <div className="space-y-2 border-t border-[var(--hero-border)] pt-2.5">
        <div className="flex items-center justify-between px-1 text-[10px] text-[var(--hero-text-muted)]">
          <span>Active Track</span>
          <span className="font-mono">
            {HERO_SCENES.find((s) => s.id === activeSceneId)?.code ?? "01"}/05
          </span>
        </div>
        <Link
          href="/rgpv/aiml/semester-3/al-303"
          className="block rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] px-2.5 py-2 transition-colors hover:border-[var(--hero-accent-ring)]"
        >
          <div className="font-mono text-[10px] font-semibold text-[var(--hero-text-primary)]">
            AL-303 · Data Structure
          </div>
          <div className="mt-0.5 text-[10px] text-[var(--hero-text-muted)]">
            RGPV · B.Tech AI &amp; ML · Sem III
          </div>
        </Link>
      </div>
    </aside>
  );
}
