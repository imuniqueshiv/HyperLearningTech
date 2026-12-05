import Link from "next/link";
import { ArrowRight, ChevronRight, GraduationCap } from "lucide-react";

export function HeroCopy() {
  return (
    <div className="pointer-events-none relative z-20 mx-auto w-full max-w-[1280px] px-4 pt-8 sm:px-8 sm:pt-9 lg:px-10 lg:pt-11 xl:pt-12 min-[1440px]:pt-14">
      <div className="pointer-events-auto max-w-[960px]">
        <p className="hero-rise-1 inline-flex items-center gap-2 text-[12.5px] font-medium tracking-[-0.01em] text-[#626670] dark:text-[#B7BCC6]">
          <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>RGPV Engineering · Built for Excellence.</span>
        </p>

        <h1 className="hero-rise-1 mt-2 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif] text-[clamp(1.75rem,1.35rem+1.55vw,2.85rem)] font-[525] leading-[1.08] tracking-[-0.044em]">
          <span className="block text-[#626670] dark:text-[#B7BCC6]">
            Don&apos;t learn everything.
          </span>
          <span className="inline-block text-[#17181C] dark:text-[#F5F7FA]">
            Learn what makes you...
          </span>
          <span className="block pb-[0.04em] font-[Georgia,'Times_New_Roman',serif] text-[1.5em] font-normal italic leading-[1.08] tracking-[-0.038em] text-[#17181C] dark:text-[#F5F7FA]">
            Exceptional.
          </span>
        </h1>

        <p className="hero-rise-2 mt-3 max-w-[62ch] text-[15.5px] font-[450] leading-[1.52] tracking-[-0.012em] text-[#353942] text-pretty dark:text-[#D5D9E2] sm:text-[17px]">
          Information is everywhere. Time is irreplaceable. Make it count.
        </p>

        <div className="hero-rise-3 mt-5 flex flex-nowrap items-center gap-2 sm:gap-3">
          <Link
            href="/rgpv"
            className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#17181C] px-3 py-2.5 text-[12.5px] font-medium text-[#FAFAFB] transition-all duration-150 hover:bg-[#263B63] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hero-bg)] dark:bg-[#F5F7FA] dark:text-[#050607] dark:hover:bg-white min-[360px]:px-3.5 min-[360px]:text-[13px] sm:min-h-[42px] sm:gap-2 sm:px-5 sm:text-[14px]"
          >
            <span>Start Learning</span>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/subjects"
            className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-transparent px-2.5 py-2.5 text-[12.5px] font-medium text-[var(--hero-text-secondary)] transition-colors duration-150 hover:border-[#D6DAE3] hover:bg-[var(--hero-surface)] hover:text-[var(--hero-text-primary)] active:bg-[var(--hero-surface-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hero-bg)] dark:hover:border-[#383E48] min-[360px]:px-3.5 min-[360px]:text-[13px] sm:min-h-[42px] sm:px-3.5 sm:text-[14px]"
          >
            <span>Explore Platform</span>
            <ChevronRight
              className="h-3.5 w-3.5 shrink-0 opacity-75 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
