"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import ConciseFooter from "@/components/concise-footer";

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const WhatsappIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface FooterLinkItem {
  name: string;
  href: string;
  external?: boolean;
}

const footerColumns: { title: string; links: FooterLinkItem[] }[] = [
  {
    title: "Platform",
    links: [
      { name: "RGPV Engineering Hub", href: "/rgpv" },
      { name: "Subjects & Syllabus", href: "/subjects" },
      { name: "Previous Year Questions", href: "/rgpv" },
      { name: "AI Learning Assistant", href: "/about" },
      { name: "Target CGPA", href: "/cgpa-calculator" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Our Vision", href: "/about" },
      { name: "Creators", href: "/creators" },
      { name: "Contact Us", href: "/contact" },
      {
        name: "Partner With Us",
        href: "mailto:admin@hyperlearningtech.in?subject=Partnership%20Inquiry%20-%20Hyper%20Learning%20Tech",
        external: true,
      },
    ],
  },
  {
    title: "Community",
    links: [
      { name: "Get Involved", href: "/creators" },
      {
        name: "Contribute to HyperLearningTech",
        href: "https://github.com/imuniqueshiv/HyperLearningTech",
        external: true,
      },
      {
        name: "Join Our Community",
        href: "https://chat.whatsapp.com/GdDFUTaQfAV2Yns76O5bOC",
        external: true,
      },
      {
        name: "Support Us",
        href: "mailto:admin@hyperlearningtech.in?subject=Supporting%20Hyper%20Learning%20Tech",
        external: true,
      },
      { name: "Share Feedback", href: "/contact" },
    ],
  },
  {
    title: "Resources & Support",
    links: [
      {
        name: "Help & Support",
        href: "mailto:admin@hyperlearningtech.in?subject=Help%20%26%20Support%20-%20Hyper%20Learning%20Tech",
        external: true,
      },
      { name: "Student Login", href: "/sign-in" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Report an Issue", href: "/contact" },
    ],
  },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/hyperlearningtech/?viewAsMember=true",
    icon: LinkedinIcon,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/hyperlearningtech/",
    icon: InstagramIcon,
  },
  {
    name: "WhatsApp Community",
    href: "https://chat.whatsapp.com/GdDFUTaQfAV2Yns76O5bOC",
    icon: WhatsappIcon,
  },
  {
    name: "X",
    href: "https://x.com/HLTechOfficial",
    icon: XIcon,
  },
  {
    name: "GitHub",
    href: "https://github.com/imuniqueshiv/HyperLearningTech",
    icon: GithubIcon,
  },
];

const AUTH_ROUTES = ["/sign-in", "/sign-up"];

function FullFooter() {
  const linkClass =
    "inline-flex min-h-[28px] items-center rounded-sm text-[13.5px] font-normal leading-[1.35] text-[#525864] dark:text-[#B7BCC6] transition-colors duration-150 hover:text-[#17181C] dark:hover:text-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/45 dark:focus-visible:ring-white/40";

  return (
    <footer className="relative border-t border-[#E0E2E7] dark:border-[#2B3038] bg-[#FAFAFB] dark:bg-[#050607] overflow-x-clip font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
      <div className="mx-auto max-w-[1280px] px-5 pt-14 pb-6 sm:px-8 lg:px-10 lg:pt-16">
        {/* Top Multi-Column Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand, Contact & Social Column */}
          <div className="flex flex-col lg:col-span-4">
            <Link
              href="/"
              className="group inline-flex w-fit items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/45 dark:focus-visible:ring-white/40"
            >
              <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg">
                <Image
                  src="/hl-logo.png"
                  alt="Hyper Learning Tech Logo"
                  width={36}
                  height={36}
                  className="h-8 w-8 object-contain dark:hidden"
                />
                <Image
                  src="/hl-logo-dark.png"
                  alt="Hyper Learning Tech Logo"
                  width={36}
                  height={36}
                  className="hidden h-8 w-8 object-contain dark:block"
                />
              </div>
              <div>
                <p className="text-[17px] font-semibold leading-tight tracking-[-0.02em] text-[#17181C] dark:text-[#F5F7FA]">
                  Hyper Learning Tech
                </p>
                <p className="mt-0.5 text-[11.5px] font-medium text-[#68717E] dark:text-[#8F96A3]">
                  AI-Powered Learning Platform
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-[28ch] text-[13.5px] leading-[1.6] text-[#525864] dark:text-[#B7BCC6]">
              Designed to progress, upskill, and grow.
            </p>

            {/* Get in Touch */}
            <div className="mt-7">
              <h3 className="text-[12px] font-medium tracking-[-0.01em] text-[#17181C] dark:text-[#F5F7FA]">
                Get in Touch
              </h3>
              <ul className="mt-2.5 space-y-2">
                <li>
                  <a
                    href="mailto:admin@hyperlearningtech.in"
                    className="group inline-flex items-center gap-2 rounded-sm text-[13px] text-[#525864] dark:text-[#B7BCC6] break-all transition-colors duration-150 hover:text-[#17181C] dark:hover:text-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/45 dark:focus-visible:ring-white/40"
                  >
                    <Mail
                      className="h-3.5 w-3.5 shrink-0 text-[#68717E] dark:text-[#8F96A3] transition-colors duration-150 group-hover:text-[#17181C] dark:group-hover:text-[#F5F7FA]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>admin@hyperlearningtech.in</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hyperlearningtech@gmail.com"
                    className="group inline-flex items-center gap-2 rounded-sm text-[13px] text-[#525864] dark:text-[#B7BCC6] break-all transition-colors duration-150 hover:text-[#17181C] dark:hover:text-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/45 dark:focus-visible:ring-white/40"
                  >
                    <Mail
                      className="h-3.5 w-3.5 shrink-0 text-[#68717E] dark:text-[#8F96A3] transition-colors duration-150 group-hover:text-[#17181C] dark:group-hover:text-[#F5F7FA]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>hyperlearningtech@gmail.com</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Unified Social Links */}
            <div className="mt-6 flex items-center gap-1">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#68717E] dark:text-[#8F96A3] transition-colors duration-150 hover:bg-[#F1F2F5] hover:text-[#17181C] dark:hover:bg-[#15181E] dark:hover:text-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B63]/45 dark:focus-visible:ring-white/40"
                >
                  <social.icon className="h-[17px] w-[17px]" />
                </a>
              ))}
            </div>
          </div>

          {/* 4-Column Navigation */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8 lg:gap-8"
          >
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-[12.5px] font-medium tracking-[-0.01em] text-[#17181C] dark:text-[#F5F7FA]">
                  {column.title}
                </h3>
                <ul className="mt-3.5 space-y-2">
                  {column.links.map((item) => (
                    <li key={item.name}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target={
                            item.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            item.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className={linkClass}
                        >
                          {item.name}
                        </a>
                      ) : (
                        <Link href={item.href} className={linkClass}>
                          {item.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="mt-12 border-t border-[#E0E2E7] dark:border-[#2B3038] pt-6">
          <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between md:gap-6">
            <p className="text-[12px] text-[#68717E] dark:text-[#8F96A3] shrink-0">
              © {new Date().getFullYear()} Hyper Learning Tech. All rights
              reserved.
            </p>
            <p className="text-[12px] leading-[1.6] text-[#68717E] dark:text-[#8F96A3] md:text-right">
              <span className="font-medium text-[#525864] dark:text-[#B7BCC6]">
                Disclaimer:
              </span>{" "}
              Some content may contain errors. Please cross-check and share
              corrections via our feedback section.
            </p>
          </div>
        </div>

        {/* Editorial Wordmark Signature */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden pt-5 sm:pt-7"
        >
          <p className="text-center font-semibold uppercase tracking-[0.14em] [word-spacing:0.35em] text-[clamp(0.95rem,4.1vw,3.95rem)] leading-[0.88] text-[#17181C]/[0.06] dark:text-[#F1F1F3]/[0.05] [mask-image:linear-gradient(to_bottom,black_38%,transparent_100%)]">
            HYPER LEARNING TECH
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Footer() {
  const pathname = usePathname();

  if (AUTH_ROUTES.includes(pathname)) {
    return null;
  }

  if (pathname === "/" || pathname === "/about" || pathname === "/contact") {
    return <FullFooter />;
  }

  const isRgpvRoute = pathname === "/rgpv" || pathname.startsWith("/rgpv/");

  if (/^\/rgpv\/[^/]+(?:\/[^/]+){0,2}$/.test(pathname)) {
    return <ConciseFooter neutralSurface isRgpvRoute={isRgpvRoute} />;
  }

  return <ConciseFooter isRgpvRoute={isRgpvRoute} />;
}
