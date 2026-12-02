import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BookOpen,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  HardHat,
  Lightbulb,
  Network,
  Radio,
  Shield,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { branches } from "@/lib/data/branches";
import { cn } from "@/lib/utils";

const branchIcons: Partial<Record<string, LucideIcon>> = {
  common: BookOpen,
  aiml: BrainCircuit,
  cse: Code2,
  csit: Database,
  aids: Database,
  csbs: Network,
  cscy: Shield,
  civil: HardHat,
  me: Wrench,
  ec: Radio,
  ee: Zap,
  eee: Lightbulb,
  ei: Cpu,
  ex: Atom,
};

const sortedBranches = [
  ...branches.filter((branch) => branch.status === "Available"),
  ...branches.filter((branch) => branch.status === "Coming Soon"),
];

const rowClassName =
  "flex h-full min-h-20 items-center gap-3 px-2.5 py-3.5 sm:min-h-[5.5rem] sm:gap-4 sm:px-4";

export default function BranchGrid() {
  return (
    <section
      id="branches"
      aria-labelledby="branch-heading"
      className="scroll-mt-16 border-y border-slate-200/80 bg-slate-50/70 py-14 sm:py-20 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-7 sm:mb-10">
          <h2
            id="branch-heading"
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Choose Your Branch
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Browse the syllabus, study materials, and previous-year questions by
            semester.
          </p>
        </header>

        <ul
          role="list"
          className="grid grid-cols-1 md:grid-cols-2 md:gap-x-7 lg:gap-x-10"
        >
          {sortedBranches.map((branch) => {
            const Icon = branchIcons[branch.id] ?? BookOpen;
            const isCommon = branch.id === "common";
            const content = (
              <>
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 group-hover:text-blue-700 group-focus-visible:text-blue-700 sm:size-11 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:group-hover:text-blue-300 dark:group-focus-visible:text-blue-300",
                    isCommon &&
                      "border-blue-200 text-blue-700 dark:border-blue-400/25 dark:bg-blue-500/15 dark:text-blue-300"
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    className="size-[18px]"
                    strokeWidth={1.7}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm leading-5 font-semibold tracking-wide text-foreground sm:text-base">
                    {branch.id.toUpperCase()}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-slate-600 dark:text-slate-400">
                    {branch.name}
                  </span>
                </span>
              </>
            );

            return (
              <li
                key={branch.id}
                className="min-w-0 border-b border-slate-200 first:border-t md:nth-2:border-t dark:border-slate-800"
              >
                {branch.status === "Available" ? (
                  <Link
                    prefetch={false}
                    href={`/rgpv/${branch.slug}`}
                    className={cn(
                      rowClassName,
                      "group relative transition-colors hover:bg-blue-50/70 focus-visible:z-10 focus-visible:bg-blue-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600 motion-reduce:transition-none dark:hover:bg-blue-500/10 dark:focus-visible:bg-blue-500/10 dark:focus-visible:outline-blue-400",
                      isCommon &&
                        "bg-blue-50 before:absolute before:inset-y-3 before:start-0 before:w-0.5 before:rounded-full before:bg-blue-600 hover:bg-blue-100/70 dark:bg-blue-500/10 dark:before:bg-blue-400 dark:hover:bg-blue-500/15"
                    )}
                  >
                    {content}
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full border border-blue-200/80 bg-white text-blue-700 transition-colors group-hover:border-blue-700 group-hover:bg-blue-700 group-hover:text-white group-focus-visible:border-blue-700 group-focus-visible:bg-blue-700 group-focus-visible:text-white motion-reduce:transition-none dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-300 dark:group-hover:border-blue-300 dark:group-hover:bg-blue-300 dark:group-hover:text-slate-950 dark:group-focus-visible:border-blue-300 dark:group-focus-visible:bg-blue-300 dark:group-focus-visible:text-slate-950"
                    >
                      <ArrowRight className="size-4" />
                    </span>
                  </Link>
                ) : (
                  <div className={rowClassName}>
                    {content}
                    <span className="shrink-0 rounded-full border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 sm:px-2.5 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                      Coming soon
                    </span>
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
