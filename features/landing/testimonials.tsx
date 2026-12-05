"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import {
  Quote,
  Star,
  Pause,
  Play,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { landingTestimonials } from "@/lib/data/landing";

function MobileReviewText({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > 165;

  return (
    <div>
      <p
        className={`text-[14px] leading-[1.58] text-[var(--landing-text-secondary)] ${
          isLong && !expanded ? "line-clamp-4" : ""
        }`}
      >
        &ldquo;{text}&rdquo;
      </p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-1.5 text-[12px] font-medium text-[var(--landing-text-primary)] underline decoration-[var(--landing-border)] underline-offset-4 hover:decoration-[var(--landing-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:focus-visible:ring-white/40"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}

export default function Testimonials() {
  const [isPaused, setIsPaused] = useState(false);
  const [mobileIndex, setMobileIndex] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const programmaticLockUntilRef = useRef(0);
  const totalCount = landingTestimonials.length;

  const scrollToSlide = (nextIdx: number) => {
    const wrapped = (nextIdx + totalCount) % totalCount;
    programmaticLockUntilRef.current = Date.now() + 450;
    setMobileIndex(wrapped);
    const track = mobileTrackRef.current;
    if (!track) return;
    track.scrollTo({
      left: wrapped * track.clientWidth,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const track = mobileTrackRef.current;
    if (!track) return;

    let rafId = 0;
    const handleScroll = () => {
      if (Date.now() < programmaticLockUntilRef.current) return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!track.clientWidth) return;
        const idx = Math.round(track.scrollLeft / track.clientWidth);
        const clamped = Math.max(0, Math.min(totalCount - 1, idx));
        setMobileIndex((prev) => (prev === clamped ? prev : clamped));
      });
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", handleScroll);
    };
  }, [totalCount]);

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden border-t border-[var(--landing-border)] bg-[var(--landing-background)] py-11 sm:py-20 lg:py-24 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
        <style>{`
          @keyframes custom-marquee {
            0% { transform: translate3d(0, 0, 0); }
            100% { transform: translate3d(-50%, 0, 0); }
          }
          .testimonials-marquee {
            animation: custom-marquee 42s linear infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .testimonials-marquee {
              animation: none;
            }
          }
        `}</style>

        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-10">
          {/* Editorial Split Header */}
          <motion.div
            initial={{ opacity: 0.99, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-7 flex flex-col gap-4 sm:mb-12 sm:gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[-0.01em] text-[var(--landing-text-secondary)] sm:text-[12.5px]">
                <Quote className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Student Feedback</span>
              </p>

              <h2 className="mt-2 text-[clamp(1.625rem,1.35rem+1.2vw,2.5rem)] font-[550] leading-[1.1] tracking-[-0.032em] sm:mt-2.5">
                <span className="block text-[var(--landing-text-muted)]">
                  Loved by thousands of
                </span>
                <span className="block text-[var(--landing-text-primary)]">
                  engineering students.
                </span>
              </h2>

              <p className="mt-2.5 max-w-[54ch] text-[14px] leading-[1.6] text-[var(--landing-text-secondary)] sm:mt-3 sm:text-[16px]">
                Hyper Learning is designed to simplify engineering education
                through AI-powered learning and smarter exam preparation.
              </p>
            </div>

            {/* Restrained Rating Summary & Desktop Playback Control */}
            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-end">
              <div className="inline-flex items-center gap-2.5 rounded-[10px] border border-[var(--landing-border)] bg-[var(--landing-surface)] px-3 py-1.5 sm:gap-3 sm:px-3.5 sm:py-2">
                <div
                  className="flex items-center gap-0.5 sm:gap-1"
                  aria-hidden="true"
                >
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-3 w-3 fill-amber-500 text-amber-500 sm:h-3.5 sm:w-3.5"
                    />
                  ))}
                </div>
                <span className="text-[12.5px] font-semibold tracking-[-0.01em] text-[var(--landing-text-primary)] sm:text-[13px]">
                  4.9/5
                </span>
                <span
                  className="h-3.5 w-px bg-[var(--landing-border)]"
                  aria-hidden="true"
                />
                <span className="text-[12px] text-[var(--landing-text-secondary)] sm:text-[12.5px]">
                  500+ students
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                className="hidden h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[var(--landing-border)] bg-[var(--landing-surface)] text-[var(--landing-text-secondary)] transition-colors duration-200 hover:border-[#C8CDD6] hover:bg-[var(--landing-surface-elevated)] hover:text-[var(--landing-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:hover:border-[#383E48] dark:focus-visible:ring-white/40 md:inline-flex"
                aria-label={
                  isPaused ? "Play testimonials" : "Pause testimonials"
                }
              >
                {isPaused ? (
                  <Play
                    className="h-3.5 w-3.5 translate-x-[1px]"
                    aria-hidden="true"
                  />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </motion.div>

          {/* Mobile Single-Card Swipeable Carousel (< md) */}
          <div className="md:hidden">
            <div
              ref={mobileTrackRef}
              role="region"
              aria-roledescription="carousel"
              aria-label="Student testimonials"
              className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {landingTestimonials.map((testimonial, idx) => (
                <article
                  key={testimonial.name}
                  aria-label={`Testimonial ${idx + 1} of ${totalCount}`}
                  className="flex w-full shrink-0 snap-center flex-col justify-between rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] p-4 text-left"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <div className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] text-[var(--landing-text-secondary)]">
                        <Quote className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>

                      <div
                        className="flex gap-0.5"
                        aria-label="5 out of 5 stars"
                      >
                        {[...Array(5)].map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="h-3 w-3 fill-amber-500/90 text-amber-500/90"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>

                    <MobileReviewText text={testimonial.review} />
                  </div>

                  <div className="mt-3.5 flex items-end justify-between gap-2.5 border-t border-[var(--landing-border)] pt-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--landing-text-primary)]">
                        {testimonial.name}
                      </h3>
                      <p className="mt-0.5 truncate text-[12px] text-[var(--landing-text-muted)]">
                        {testimonial.role}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-md border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-2 py-0.5 font-[family-name:var(--font-geist-mono),monospace] text-[10.5px] font-medium text-[var(--landing-text-secondary)]">
                      {testimonial.university}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Compact Carousel Controls */}
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollToSlide(mobileIndex - 1)}
                  aria-label="Previous testimonial"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface)] text-[var(--landing-text-secondary)] transition-colors hover:text-[var(--landing-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:focus-visible:ring-white/40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(mobileIndex + 1)}
                  aria-label="Next testimonial"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface)] text-[var(--landing-text-secondary)] transition-colors hover:text-[var(--landing-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:focus-visible:ring-white/40"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <span className="font-[family-name:var(--font-geist-mono),monospace] text-[12px] tabular-nums text-[var(--landing-text-muted)]">
                {String(mobileIndex + 1).padStart(2, "0")} /{" "}
                {String(totalCount).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Desktop & Tablet Marquee Strip (md+) */}
          <div className="relative hidden overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] md:block">
            <div
              className="testimonials-marquee flex gap-5"
              style={{
                width: "max-content",
                animationPlayState: isPaused ? "paused" : "running",
                willChange: "transform",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "translateZ(0)",
              }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {[...landingTestimonials, ...landingTestimonials].map(
                (testimonial, index) => (
                  <article
                    key={`${testimonial.name}-${index}`}
                    className="flex w-[310px] shrink-0 flex-col justify-between rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] p-5 text-left transition-colors duration-200 hover:border-[#CFD5DF] dark:hover:border-[#383E48] lg:w-[320px]"
                  >
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] text-[var(--landing-text-secondary)]">
                          <Quote className="h-3.5 w-3.5" aria-hidden="true" />
                        </div>

                        <div
                          className="flex gap-0.5"
                          aria-label="5 out of 5 stars"
                        >
                          {[...Array(5)].map((_, idx) => (
                            <Star
                              key={idx}
                              className="h-3.5 w-3.5 fill-amber-500/90 text-amber-500/90"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>

                      <p className="text-[13.5px] leading-[1.65] text-[var(--landing-text-secondary)]">
                        &ldquo;{testimonial.review}&rdquo;
                      </p>
                    </div>

                    <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--landing-border)] pt-3.5">
                      <div className="min-w-0">
                        <h3 className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--landing-text-primary)]">
                          {testimonial.name}
                        </h3>
                        <p className="mt-0.5 truncate text-[12px] text-[var(--landing-text-muted)]">
                          {testimonial.role}
                        </p>
                      </div>

                      <span className="shrink-0 rounded-md border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-2 py-0.5 font-[family-name:var(--font-geist-mono),monospace] text-[10.5px] font-medium text-[var(--landing-text-secondary)]">
                        {testimonial.university}
                      </span>
                    </div>
                  </article>
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
