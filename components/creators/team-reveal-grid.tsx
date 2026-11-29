"use client";

import * as React from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Globe } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

import { cn } from "@/lib/utils";

export interface TeamRevealSocials {
  github?: string;
  linkedin?: string;
  twitter?: string;
  instagram?: string;
  portfolio?: string;
  email?: string;
}

export interface TeamRevealMember {
  /** Stable identifier used by the controlled active state. */
  id: string;
  name: string;
  role: string;
  /** Short bullet points revealed inside the expanded active card. */
  highlights: readonly string[];
  badge?: string;
  /** Any browser-readable image URL. When omitted, an initial-based portrait is rendered. */
  image?: string;
  imageAlt?: string;
  /** CSS object-position value used when an image is supplied. */
  imagePosition?: string;
  /** Accent shown while the member is active. */
  accent?: string;
  socials?: TeamRevealSocials;
}

export interface TeamRevealGridProps
  extends Omit<React.ComponentPropsWithoutRef<"section">, "title"> {
  eyebrow?: string;
  title?: string;
  titleHighlight?: string;
  description?: string;
  members?: readonly TeamRevealMember[];
  /** Controlled active member id. */
  activeMemberId?: string | null;
  /** Initial active member id when uncontrolled. Defaults to the first member. */
  defaultActiveMemberId?: string | null;
  onActiveMemberChange?: (memberId: string | null) => void;
  /** Automatically moves the reveal between members when idle. */
  autoPlay?: boolean;
  rotationInterval?: number;
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

function InstagramColorIcon({ className }: { className?: string }) {
  const gradId = React.useId();
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-4 w-4", className)}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="20" height="20" x="2" y="2" rx="5.5" fill={`url(#${gradId})`} />
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
      />
      <circle cx="17.2" cy="6.8" r="1.15" fill="#fff" />
    </svg>
  );
}

function GmailColorIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-4 w-4", className)}
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M3 7.5V18a1.5 1.5 0 0 0 1.5 1.5H7v-8.4L3 8.1z"
      />
      <path
        fill="#34A853"
        d="M17 19.5h2.5A1.5 1.5 0 0 0 21 18V7.5l-4 3v9z"
      />
      <path
        fill="#FBBC05"
        d="M17 10.5V19.5h0V10.5l4-3V6a1.5 1.5 0 0 0-2.4-1.2L17 6z"
      />
      <path
        fill="#EA4335"
        d="M7 11.1V6l5 3.75L17 6v5.1l-5 3.75z"
      />
      <path
        fill="#C5221F"
        d="M3 7.5V6a1.5 1.5 0 0 1 2.4-1.2L7 6v4.5z"
      />
    </svg>
  );
}

function Portrait({
  member,
  active,
}: {
  member: TeamRevealMember;
  active: boolean;
}) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-xl bg-slate-200/70 transition-[height,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none dark:bg-slate-800/60",
        active ? "h-48 sm:h-52" : "h-36 sm:h-40",
      )}
    >
      {member.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={member.image}
          alt={member.imageAlt ?? member.name}
          loading="lazy"
          draggable={false}
          className={cn(
            "h-full w-full object-cover transition-[filter,transform] duration-500 ease-out motion-reduce:transition-none",
            active ? "scale-[1.03] grayscale-0" : "scale-100 grayscale",
          )}
          style={{ objectPosition: member.imagePosition ?? "center top" }}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <span className="text-2xl font-bold tracking-tight text-slate-500 dark:text-slate-400">
            {initials(member.name)}
          </span>
        </div>
      )}

      {member.badge && (
        <div
          className={cn(
            "pointer-events-none absolute right-2.5 top-2.5 z-20 flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md transition-all duration-300",
            active &&
              "border-[color-mix(in_srgb,var(--team-accent)_60%,transparent)] bg-slate-950/75",
          )}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: "var(--team-accent)" }}
          />
          {member.badge}
        </div>
      )}
    </div>
  );
}

export function TeamRevealGrid({
  eyebrow = "Meet the Team",
  title = "The People Behind",
  titleHighlight = "Hyper Learning",
  description = "A small team of dedicated individuals working together to make engineering education more accessible and effective through AI-powered learning.",
  members = [],
  activeMemberId,
  defaultActiveMemberId,
  onActiveMemberChange,
  autoPlay = true,
  rotationInterval = 3200,
  className,
  ...props
}: TeamRevealGridProps) {
  const firstMemberId = members[0]?.id ?? null;
  const [internalActiveId, setInternalActiveId] = useState<string | null>(
    defaultActiveMemberId === undefined ? firstMemberId : defaultActiveMemberId,
  );
  const [interacting, setInteracting] = useState(false);
  const isControlled = activeMemberId !== undefined;

  const memberIds = useMemo(
    () => new Set(members.map((member) => member.id)),
    [members],
  );
  const requestedActiveId = isControlled ? activeMemberId : internalActiveId;
  const resolvedActiveId =
    requestedActiveId && memberIds.has(requestedActiveId)
      ? requestedActiveId
      : firstMemberId;

  const selectMember = useCallback(
    (memberId: string | null) => {
      if (!isControlled) setInternalActiveId(memberId);
      onActiveMemberChange?.(memberId);
    },
    [isControlled, onActiveMemberChange],
  );

  useEffect(() => {
    if (!autoPlay || interacting || members.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      const currentIndex = members.findIndex(
        (member) => member.id === resolvedActiveId,
      );
      const nextIndex =
        currentIndex < 0 ? 0 : (currentIndex + 1) % members.length;
      selectMember(members[nextIndex]?.id ?? null);
    }, Math.max(rotationInterval, 1400));

    return () => window.clearInterval(timer);
  }, [
    autoPlay,
    interacting,
    members,
    resolvedActiveId,
    rotationInterval,
    selectMember,
  ]);

  return (
    <section
      className={cn(
        "relative w-full overflow-x-hidden pt-8 pb-6 lg:pt-10 lg:pb-8",
        className,
      )}
      {...props}
    >
      {/* Subtle Ambient Glows matching Hyper Learning Tech theme */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-5%] top-[-10%] h-[280px] w-[280px] rounded-full bg-blue-500/10 blur-[100px] dark:bg-blue-500/20" />
        <div className="absolute right-[15%] top-[-10%] h-[280px] w-[280px] rounded-full bg-cyan-500/10 blur-[100px] dark:bg-cyan-500/15" />
      </div>

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Compact Header */}
        <header className="mb-7 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold text-blue-700 shadow-sm backdrop-blur-md dark:bg-blue-500/10 dark:text-blue-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
            </span>
            {eyebrow}
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-4xl lg:text-[2.9rem] lg:leading-[1.12]">
            {title}{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-500 dark:to-cyan-400">
              {titleHighlight}
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-400 sm:text-[15px]">
            {description}
          </p>
        </header>

        {/* Fixed min-height on desktop prevents page fluctuation when switching active cards */}
        <ul className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:min-h-[455px] lg:grid-cols-3">
          {members.map((member) => {
            const active = member.id === resolvedActiveId;
            const detailsId = `team-member-${member.id}-details`;
            const accent = member.accent ?? "#3b82f6";

            return (
              <li
                key={member.id}
                style={{ "--team-accent": accent } as React.CSSProperties}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") {
                    setInteracting(true);
                    selectMember(member.id);
                  }
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") setInteracting(false);
                }}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-2xl border bg-slate-50/90 p-3 backdrop-blur-2xl transition-colors duration-300 motion-reduce:transition-none dark:bg-slate-900/45",
                  active
                    ? "border-[color-mix(in_srgb,var(--team-accent)_60%,transparent)] shadow-[0_6px_24px_rgb(0,0,0,0.05)] dark:shadow-none"
                    : "border-slate-200 shadow-[0_6px_24px_rgb(0,0,0,0.05)] dark:border-white/10 dark:shadow-none",
                )}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-white/20" />

                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={detailsId}
                  onClick={() => selectMember(member.id)}
                  onFocus={() => {
                    setInteracting(true);
                    selectMember(member.id);
                  }}
                  onBlur={() => setInteracting(false)}
                  className="w-full rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--team-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Portrait member={member} active={active} />

                  {/* Name + Active Dot + Role */}
                  <div className="px-1 pt-3">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                        {member.name}
                      </h2>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-2 w-2 shrink-0 rounded-full transition-colors duration-300",
                          active
                            ? "bg-[var(--team-accent)]"
                            : "bg-slate-300 dark:bg-slate-600",
                        )}
                      />
                    </div>

                    <p
                      className={cn(
                        "mt-0.5 text-[10.5px] font-semibold uppercase tracking-[0.07em] transition-colors duration-300",
                        active
                          ? "text-[var(--team-accent)]"
                          : "text-slate-500 dark:text-slate-400",
                      )}
                    >
                      {member.role}
                    </p>

                    {/* Expandable Bullet Points */}
                    <div
                      id={detailsId}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                        active
                          ? "mt-2.5 grid-rows-[1fr] opacity-100"
                          : "mt-0 grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <ul className="space-y-1 pb-0.5 text-[12.5px] leading-snug text-slate-600 dark:text-slate-300">
                          {member.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--team-accent)]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </button>

                {/* Social Links matching compact rounded-square brand icons */}
                {member.socials && (
                  <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-200/70 px-1 pt-2.5 dark:border-white/10">
                    {member.socials.github && (
                      <a
                        href={member.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/10"
                        aria-label={`${member.name} GitHub`}
                      >
                        <FaGithub size={15} />
                      </a>
                    )}
                    {member.socials.linkedin && (
                      <a
                        href={member.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-[#0A66C2] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A66C2]/40 hover:bg-[#0A66C2]/10 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-[#0A66C2]/15"
                        aria-label={`${member.name} LinkedIn`}
                      >
                        <FaLinkedin size={15} />
                      </a>
                    )}
                    {member.socials.twitter && (
                      <a
                        href={member.socials.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-[#1DA1F2] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1DA1F2]/40 hover:bg-[#1DA1F2]/10 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-[#1DA1F2]/15"
                        aria-label={`${member.name} X (Twitter)`}
                      >
                        <FaTwitter size={15} />
                      </a>
                    )}
                    {member.socials.instagram && (
                      <a
                        href={member.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E1306C]/40 hover:bg-[#E1306C]/10 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-[#E1306C]/15"
                        aria-label={`${member.name} Instagram`}
                      >
                        <InstagramColorIcon />
                      </a>
                    )}
                    {member.socials.portfolio && (
                      <a
                        href={member.socials.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-[#38BDF8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/40 hover:bg-[#38BDF8]/10 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-[#38BDF8]/15"
                        aria-label={`${member.name} Portfolio`}
                      >
                        <Globe className="h-4 w-4" />
                      </a>
                    )}
                    {member.socials.email && (
                      <a
                        href={member.socials.email}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EA4335]/40 hover:bg-[#EA4335]/10 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-[#EA4335]/15"
                        aria-label={`${member.name} Email`}
                      >
                        <GmailColorIcon />
                      </a>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default TeamRevealGrid;
