import Link from "next/link";
import Image from "next/image";

const footerLinks = [
  { name: "RGPV Engineering Hub", href: "/rgpv" },
  { name: "Subjects & Syllabus", href: "/subjects" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Creators", href: "/creators" },
];

export default function ConciseFooter({
  neutralSurface = false,
  isRgpvRoute = false,
}: {
  neutralSurface?: boolean;
  isRgpvRoute?: boolean;
}) {
  const year = new Date().getFullYear();

  return (
    <footer
      className={
        neutralSurface
          ? "border-t border-[#E0E2E7] bg-[#FAFAFB] dark:border-[#2B2E34] dark:bg-[#050505]"
          : "border-t border-[#D8E2F0] dark:border-white/[0.06] bg-[#F5F7FF] dark:bg-[#020617]"
      }
    >
      <div className="mx-auto max-w-[1280px] px-6 py-4">
        <div className="flex flex-col items-center gap-3 text-center lg:flex-row lg:flex-wrap lg:items-center lg:justify-center lg:gap-x-4 lg:gap-y-2 lg:text-left">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 text-[12px] text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
          >
            {neutralSurface ? (
              <>
                <Image
                  src="/hl-logo.png"
                  alt="Hyper Learning Tech"
                  width={16}
                  height={16}
                  className="object-contain dark:hidden"
                />
                <Image
                  src="/hl-logo-dark.png"
                  alt="Hyper Learning Tech"
                  width={16}
                  height={16}
                  className="hidden object-contain dark:block"
                />
              </>
            ) : (
              <Image
                src="/hl-logo.png"
                alt="Hyper Learning Tech"
                width={16}
                height={16}
                className="object-contain dark:brightness-[1.6]"
              />
            )}
            <span>© {year} Hyper Learning Tech. All rights reserved.</span>
          </Link>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={
                  neutralSurface
                    ? "text-[12px] text-[#525864] transition-colors hover:text-[#17181C] hover:underline dark:text-[#B7BCC6] dark:hover:text-[#F5F7FA]"
                    : "text-[12px] text-slate-500 transition-colors hover:text-blue-600 hover:underline dark:text-slate-400 dark:hover:text-slate-200"
                }
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <p
            className={
              neutralSurface
                ? "text-[11px] leading-relaxed text-[#68717E] dark:text-[#8F96A3] lg:max-w-none"
                : "text-[11px] leading-relaxed text-slate-500 dark:text-slate-500 lg:max-w-none"
            }
          >
            <span
              className={
                neutralSurface
                  ? "text-[#525864] dark:text-[#A1A6B0]"
                  : "text-slate-600 dark:text-slate-400"
              }
            >
              Disclaimer:
            </span>{" "}
            Some content may contain errors. Please cross-check and share
            corrections via our feedback section.
          </p>
        </div>

        {isRgpvRoute && (
          <div
            className={
              neutralSurface
                ? "mt-3 border-t border-[#E0E2E7] pt-3 text-center text-[11px] leading-[1.6] text-[#525864] dark:border-[#2B2E34] dark:text-[#A1A6B0]"
                : "mt-3 border-t border-[#D8E2F0] pt-3 text-center text-[11px] leading-[1.6] text-slate-600 dark:border-white/[0.06] dark:text-slate-400"
            }
          >
            <p>
              <span
                className={
                  neutralSurface
                    ? "font-medium text-[#17181C] dark:text-[#F5F5F7]"
                    : "font-medium text-slate-700 dark:text-slate-200"
                }
              >
                Disclaimer:
              </span>{" "}
              HyperLearningTech is an independent educational platform and is
              not affiliated with or operated by Rajiv Gandhi Proudyogiki
              Vishwavidyalaya (RGPV). All rights to RGPV-owned syllabi,
              examination papers and official academic materials remain with
              RGPV and their respective rights holders.
            </p>
            <p className="mt-1">
              <span
                className={
                  neutralSurface
                    ? "font-medium text-[#17181C] dark:text-[#F5F5F7]"
                    : "font-medium text-slate-700 dark:text-slate-200"
                }
              >
                Official RGPV Website:
              </span>{" "}
              <a
                href="https://www.rgpv.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className={
                  neutralSurface
                    ? "underline underline-offset-2 transition-colors hover:text-[#17181C] dark:hover:text-[#F5F5F7]"
                    : "underline underline-offset-2 transition-colors hover:text-slate-900 dark:hover:text-slate-200"
                }
              >
                https://www.rgpv.ac.in/
              </a>
            </p>
          </div>
        )}
      </div>
    </footer>
  );
}
