"use client";

import { useState } from "react";
import Link from "next/link";
import { MotionConfig, motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ArrowRight,
  MessageCircleQuestion,
  LifeBuoy,
} from "lucide-react";
import { landingFaqs as faqs } from "@/lib/data/landing";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative border-t border-[var(--landing-border)] bg-[var(--landing-background)] py-11 sm:py-20 lg:py-24 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-10">
          {/* Editorial 12-Column Split: Heading Left, Accordions Right */}
          <div className="grid grid-cols-1 gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0.99, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.3 }}
              className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start"
            >
              <p className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[-0.01em] text-[var(--landing-text-secondary)] sm:text-[12.5px]">
                <MessageCircleQuestion
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>Common Questions</span>
              </p>

              <h2 className="mt-2 text-[clamp(1.625rem,1.35rem+1.2vw,2.5rem)] font-[550] leading-[1.1] tracking-[-0.032em] sm:mt-2.5">
                <span className="block text-[var(--landing-text-muted)]">
                  Everything you need
                </span>
                <span className="block text-[var(--landing-text-primary)]">
                  to know.
                </span>
              </h2>

              <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--landing-text-secondary)] sm:mt-3 sm:text-[15px]">
                Have questions about how Hyper Learning works? Check out our
                most frequently asked questions.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0.99, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-8"
            >
              <div className="overflow-hidden rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] divide-y divide-[var(--landing-border)]">
                {faqs.map((faq, index) => {
                  const isOpen = openIndex === index;
                  const panelId = `landing-faq-panel-${index}`;
                  const buttonId = `landing-faq-trigger-${index}`;

                  return (
                    <div
                      key={faq.question}
                      className={`transition-colors duration-200 ${
                        isOpen
                          ? "bg-[var(--landing-surface-elevated)]"
                          : "hover:bg-[var(--landing-surface-elevated)]/65"
                      }`}
                    >
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="group flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#263B63]/40 dark:focus-visible:ring-white/40 sm:gap-4 sm:px-6 sm:py-5"
                      >
                        <span className="text-[14.5px] font-medium tracking-[-0.012em] text-[var(--landing-text-primary)] sm:text-[16px]">
                          {faq.question}
                        </span>
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--landing-border)] bg-[var(--landing-surface)] text-[var(--landing-text-secondary)] transition-colors duration-200 group-hover:text-[var(--landing-text-primary)]"
                          aria-hidden="true"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.24,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 pb-4 pt-0 text-[13.5px] leading-[1.6] text-[var(--landing-text-secondary)] sm:px-6 sm:pb-6 sm:text-[14.5px] sm:leading-[1.65]">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Support / Contact CTA Band */}
          <motion.div
            id="Contact"
            initial={{ opacity: 0.99, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.2 }}
            className="mt-9 scroll-mt-[88px] rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] p-4 sm:mt-16 sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--landing-text-secondary)] sm:text-[11.5px]">
                  <LifeBuoy className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Student Support</span>
                </div>

                <h3 className="mt-2.5 text-[20px] font-[550] leading-tight tracking-[-0.025em] text-[var(--landing-text-primary)] sm:mt-3.5 sm:text-[26px]">
                  Still have questions?
                </h3>

                <p className="mt-1 text-[13.5px] leading-[1.55] text-[var(--landing-text-secondary)] sm:mt-1.5 sm:text-[15px] sm:leading-[1.6]">
                  Can&apos;t find the answer you&apos;re looking for? Please
                  chat to our friendly team.
                </p>
              </div>

              <div className="grid shrink-0 grid-cols-1 gap-2 min-[340px]:grid-cols-2 sm:flex sm:flex-nowrap sm:items-center sm:gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-lg bg-[#17181C] px-3 py-2 text-[12.5px] font-medium text-[#FAFAFB] transition-colors duration-200 hover:bg-[#263B63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:bg-[#F5F7FA] dark:text-[#050607] dark:hover:bg-white dark:focus-visible:ring-white/40 sm:min-h-[42px] sm:w-auto sm:px-5 sm:text-[14px]"
                >
                  Contact Support
                </Link>
                <Link
                  href="/#Home"
                  className="group inline-flex min-h-[44px] w-full items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-[var(--landing-border)] bg-[var(--landing-surface-subtle)] px-3 py-2 text-[12.5px] font-medium text-[var(--landing-text-primary)] transition-colors duration-200 hover:border-[#C8CDD6] hover:bg-[var(--landing-surface-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:hover:border-[#383E48] dark:focus-visible:ring-white/40 sm:min-h-[42px] sm:w-auto sm:gap-1.5 sm:px-5 sm:text-[14px]"
                >
                  <span>Get Started Free</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
