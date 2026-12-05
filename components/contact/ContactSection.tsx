"use client";

import React, { useState } from "react";
import {
  Bug,
  Headphones,
  Mail,
  MessageSquareText,
  PenLine,
  Send,
  Tag,
  User,
} from "lucide-react";
import { toast } from "sonner";
import orbitStyles from "./ContactIconOrbit.module.css";

type CategoryId = "issue" | "support" | "feedback";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const contactOptions: ReadonlyArray<{
  id: CategoryId;
  title: string;
  description: string;
  subjectPrefix: string;
  icon: typeof Bug;
}> = [
  {
    id: "issue",
    title: "Report Issues",
    description: "Help us improve",
    subjectPrefix: "Issue Report",
    icon: Bug,
  },
  {
    id: "support",
    title: "Get Support",
    description: "We're here to help",
    subjectPrefix: "Support Request",
    icon: Headphones,
  },
  {
    id: "feedback",
    title: "Share Feedback",
    description: "Your feedback matters",
    subjectPrefix: "Platform Feedback",
    icon: MessageSquareText,
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(
    null
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailtoHref, setPreparedMailtoHref] = useState<string | null>(
    null
  );

  const handleCategorySelect = (
    categoryId: CategoryId,
    subjectPrefix: string
  ) => {
    setSelectedCategory(categoryId);
    setPreparedMailtoHref(null);
    setFormData((prev) => {
      const trimmed = prev.subject.trim();
      const matchedPrefix = contactOptions.find((option) =>
        trimmed.startsWith(`${option.subjectPrefix}:`)
      );

      let nextSubject = `${subjectPrefix}: `;
      if (matchedPrefix) {
        const remainder = trimmed
          .slice(`${matchedPrefix.subjectPrefix}:`.length)
          .trimStart();
        nextSubject = remainder
          ? `${subjectPrefix}: ${remainder}`
          : `${subjectPrefix}: `;
      } else if (trimmed.length > 0) {
        nextSubject = `${subjectPrefix}: ${trimmed}`;
      }

      return { ...prev, subject: nextSubject };
    });

    setErrors((prev) => ({ ...prev, subject: undefined }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const fieldName = e.target.name as keyof typeof formData;
    const value = e.target.value;

    setFormData((prev) => ({ ...prev, [fieldName]: value }));
    setPreparedMailtoHref(null);

    if (errors[fieldName]) {
      setErrors((prev) => ({ ...prev, [fieldName]: undefined }));
    }
  };

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      nextErrors.name = "Please enter your name.";
    }
    if (!trimmedEmail) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!trimmedSubject) {
      nextErrors.subject = "Please add a brief subject.";
    }
    if (!trimmedMessage) {
      nextErrors.message = "Please enter your message.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please check the highlighted fields.");
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    const mailtoBody = `${trimmedMessage}\n\n---\nFrom: ${trimmedName} (${trimmedEmail})`;
    const mailtoHref = `mailto:admin@hyperlearningtech.in?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(mailtoBody)}`;

    setPreparedMailtoHref(mailtoHref);
    toast.info("Opening your email client", {
      description:
        "Complete sending the pre-filled email addressed to admin@hyperlearningtech.in.",
    });

    window.location.href = mailtoHref;
  };

  const inputBaseClass =
    "w-full rounded-lg border bg-[var(--landing-surface-subtle)] text-[13.5px] text-[var(--landing-text-primary)] placeholder:text-[var(--landing-text-muted)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2";

  const getFieldBorderClass = (hasError: boolean) =>
    hasError
      ? "border-red-500/70 focus-visible:border-red-500 focus-visible:ring-red-500/25"
      : "border-[var(--landing-border)] focus-visible:border-[#263B63]/60 focus-visible:ring-[#263B63]/25 dark:focus-visible:border-[#4B74C4]/60 dark:focus-visible:ring-[#4B74C4]/30";

  return (
    <section
      id="Contact"
      className="route-page-enter relative overflow-x-clip bg-[var(--landing-background)] font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]"
    >
      {/* Subtle 5% Midnight-Blue Atmospheric Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute right-[-10%] top-[-140px] h-[460px] w-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(38,59,99,0.06)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(18,40,74,0.34)_0%,transparent_68%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:items-center lg:gap-0">
          {/* Left Column — Editorial Identity, Contact Options & Direct Email */}
          <div className="lg:col-span-6 lg:pr-12 xl:pr-14">
            <div className="flex items-center gap-3">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[#525864] dark:text-[#B7BCC6] sm:text-[12px]">
                Contact Us
              </span>
              <span
                aria-hidden="true"
                className="h-px w-10 bg-[var(--landing-border)]"
              />
            </div>

            <h1 className="mt-4 font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif] text-[clamp(2rem,1.5rem+1.6vw,3.1rem)] font-[525] leading-[1.06] tracking-[-0.042em]">
              <span className="block text-[#626670] dark:text-[#B7BCC6]">
                We&apos;re here to
              </span>
              <span className="block pb-[0.04em] font-[Georgia,'Times_New_Roman',serif] text-[1.22em] font-normal italic leading-[1.06] tracking-[-0.032em] text-[#17181C] dark:text-[#F5F7FA]">
                help you today.
              </span>
            </h1>

            <p className="mt-4 max-w-[46ch] text-[15px] font-[430] leading-[1.6] tracking-[-0.01em] text-[var(--landing-text-secondary)] sm:text-[16px]">
              Have a question, found an issue, or want to share an idea?
              We&apos;d love to hear from you.
            </p>

            {/* Interactive Contact Options */}
            <div
              role="group"
              aria-label="Choose a contact topic"
              className="mt-6 grid grid-cols-1 gap-2.5 min-[500px]:grid-cols-3 sm:mt-7 sm:gap-3"
            >
              {contactOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = selectedCategory === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      handleCategorySelect(option.id, option.subjectPrefix)
                    }
                    aria-pressed={isSelected}
                    className={`group flex min-h-[44px] w-full items-center gap-3 rounded-[10px] border p-3 text-left transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:focus-visible:ring-white/40 min-[500px]:flex-col min-[500px]:items-start min-[500px]:gap-2.5 min-[500px]:p-3.5 ${
                      isSelected
                        ? "border-[#263B63]/55 bg-[#263B63]/[0.06] text-[var(--landing-text-primary)] dark:border-[#36548A]/70 dark:bg-[#12284A]/55"
                        : "border-[var(--landing-border)] bg-[var(--landing-surface)] text-[var(--landing-text-secondary)] hover:border-[#C8CDD6] hover:bg-[var(--landing-surface-elevated)] hover:text-[var(--landing-text-primary)] dark:hover:border-[#383E48]"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${
                        isSelected
                          ? "border-[#263B63]/35 bg-[#263B63] text-[#FAFAFB] dark:border-[#4D77C4]/50 dark:bg-[#17345F] dark:text-[#F5F7FA]"
                          : "border-[var(--landing-border)] bg-[var(--landing-surface-elevated)] text-[#525864] group-hover:text-[#17181C] dark:text-[#B7BCC6] dark:group-hover:text-[#F5F7FA]"
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>

                    <div className="min-w-0">
                      <span className="block text-[13px] font-semibold leading-tight tracking-[-0.01em] text-[var(--landing-text-primary)]">
                        {option.title}
                      </span>
                      <span className="mt-0.5 block text-[11.5px] leading-snug text-[var(--landing-text-muted)]">
                        {option.description}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Direct Official Emails */}
            <div className="mt-7 border-t border-[var(--landing-border)] pt-5">
              <p className="font-[family-name:var(--font-geist-mono),monospace] text-[10.5px] font-medium uppercase tracking-[0.08em] text-[var(--landing-text-muted)]">
                Direct Contact
              </p>
              <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
                <a
                  href="mailto:admin@hyperlearningtech.in"
                  className="inline-flex w-fit max-w-full items-center gap-2 rounded-sm text-[13.5px] font-medium text-[var(--landing-text-primary)] break-all transition-colors duration-150 hover:text-[#263B63] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:hover:text-white dark:focus-visible:ring-white/40"
                >
                  <Mail
                    className="h-3.5 w-3.5 shrink-0 text-[var(--landing-text-muted)]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>admin@hyperlearningtech.in</span>
                </a>
                <a
                  href="mailto:hyperlearningtech@gmail.com"
                  className="inline-flex w-fit max-w-full items-center gap-2 rounded-sm text-[13.5px] text-[var(--landing-text-secondary)] break-all transition-colors duration-150 hover:text-[var(--landing-text-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:focus-visible:ring-white/40"
                >
                  <Mail
                    className="h-3.5 w-3.5 shrink-0 text-[var(--landing-text-muted)]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>hyperlearningtech@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column — Refined Contact Form Card */}
          <div className="lg:col-span-6 lg:border-l lg:border-[var(--landing-border)] lg:pl-12 xl:pl-14">
            <div className="relative mx-auto w-full max-w-[540px] overflow-hidden rounded-[12px] border border-[var(--landing-border)] bg-[var(--landing-surface)] p-5 sm:p-7">
              {/* Restored Animated Orbital Mail Icon */}
              <div className={orbitStyles.heroIconWrapper} aria-hidden="true">
                <div className={orbitStyles.staticConcentricRing} />
                <div
                  className={orbitStyles.signalRing}
                  style={{ animationDelay: "0s" }}
                />
                <div
                  className={orbitStyles.signalRing}
                  style={{ animationDelay: "1.5s" }}
                />
                <div
                  className={orbitStyles.signalRing}
                  style={{ animationDelay: "3s" }}
                />

                <div className={orbitStyles.mailIconCircle}>
                  <Mail size={22} strokeWidth={1.5} />
                </div>

                <div className={orbitStyles.orbitLayer}>
                  <div className={orbitStyles.floatingDot1} />
                  <div className={orbitStyles.floatingDot2} />
                  <div className={orbitStyles.floatingDot3} />
                </div>
              </div>

              <h2 className="relative z-10 mt-2 text-center text-[22px] font-[550] leading-tight tracking-[-0.025em] text-[var(--landing-text-primary)] sm:text-[24px]">
                Send us a message
              </h2>
              <p className="mt-1 text-center text-[13.5px] text-[var(--landing-text-secondary)]">
                Let&apos;s start a conversation.
              </p>

              <div
                aria-hidden="true"
                className="my-5 border-t border-[var(--landing-border)]"
              />

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12.5px] font-medium text-[var(--landing-text-primary)]"
                    >
                      Your name
                    </label>
                    <div className="relative mt-1.5">
                      <User
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--landing-text-muted)]"
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        placeholder="Enter your name"
                        className={`${inputBaseClass} h-10 pl-9 pr-3 ${getFieldBorderClass(
                          Boolean(errors.name)
                        )}`}
                      />
                    </div>
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-[12px] text-red-600 dark:text-red-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12.5px] font-medium text-[var(--landing-text-primary)]"
                    >
                      Your email
                    </label>
                    <div className="relative mt-1.5">
                      <Mail
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--landing-text-muted)]"
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        placeholder="you@example.com"
                        className={`${inputBaseClass} h-10 pl-9 pr-3 ${getFieldBorderClass(
                          Boolean(errors.email)
                        )}`}
                      />
                    </div>
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-[12px] text-red-600 dark:text-red-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[12.5px] font-medium text-[var(--landing-text-primary)]"
                  >
                    Subject
                  </label>
                  <div className="relative mt-1.5">
                    <Tag
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--landing-text-muted)]"
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? "contact-subject-error" : undefined
                      }
                      placeholder="How can we help?"
                      className={`${inputBaseClass} h-10 pl-9 pr-3 ${getFieldBorderClass(
                        Boolean(errors.subject)
                      )}`}
                    />
                  </div>
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 text-[12px] text-red-600 dark:text-red-400"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[12.5px] font-medium text-[var(--landing-text-primary)]"
                  >
                    Message
                  </label>
                  <div className="relative mt-1.5">
                    <PenLine
                      className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--landing-text-muted)]"
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      placeholder="Share feedback, describe an issue, or ask a question..."
                      className={`${inputBaseClass} min-h-[112px] resize-y py-2.5 pl-9 pr-3 sm:min-h-[124px] ${getFieldBorderClass(
                        Boolean(errors.message)
                      )}`}
                    />
                  </div>
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-[12px] text-red-600 dark:text-red-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#17181C] px-5 py-2.5 text-[13.5px] font-medium text-[#FAFAFB] transition-all duration-150 hover:bg-[#263B63] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/40 dark:bg-[#F5F7FA] dark:text-[#050607] dark:hover:bg-white dark:focus-visible:ring-white/40"
                  >
                    <span>Send Message</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <p className="mt-2.5 text-center text-[12px] leading-[1.5] text-[var(--landing-text-muted)]">
                    Submitting opens your default email client pre-addressed to{" "}
                    <span className="text-[var(--landing-text-secondary)]">
                      admin@hyperlearningtech.in
                    </span>
                    .
                  </p>

                  {preparedMailtoHref && (
                    <div
                      role="status"
                      className="mt-3 rounded-lg border border-[#263B63]/25 bg-[var(--landing-surface-elevated)] px-3.5 py-2.5 text-[12.5px] leading-[1.5] text-[var(--landing-text-secondary)] dark:border-[#4B74C4]/30"
                    >
                      Draft opened in your email client. Send the email there to
                      complete delivery, or{" "}
                      <a
                        href={preparedMailtoHref}
                        className="font-medium text-[var(--landing-text-primary)] underline underline-offset-2"
                      >
                        reopen the draft
                      </a>
                      .
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
