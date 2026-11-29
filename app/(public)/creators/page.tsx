"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import {
  TeamRevealGrid,
  type TeamRevealMember,
} from "@/components/creators/team-reveal-grid";

const teamMembers: readonly TeamRevealMember[] = [
  {
    id: "shiv",
    name: "Shiv Raj Singh",
    badge: "Founder",
    role: "Product & Tech Lead · Full Stack Developer",
    highlights: [
      "Leads product vision & platform strategy",
      "Defines features & technology roadmap",
      "Architects AI systems & core engineering",
      "Oversees platform build & execution",
    ],
    image: "/creators/shivraj.jpg",
    imagePosition: "center 20%",
    accent: "#3b82f6",
    socials: {
      github: "https://github.com/imuniqueshiv",
      linkedin: "https://www.linkedin.com/in/shiv-raj-singh-387973299/",
      twitter: "https://x.com/imuniqueshiv",
      portfolio: "https://imuniqueshiv-portfolio.vercel.app/",
      email: "mailto:singhshivraj89969@gmail.com",
    },
  },
  {
    id: "nitin",
    name: "Nitin Mohan",
    badge: "Co-Founder",
    role: "Design & UI/UX Lead · Full Stack Developer",
    highlights: [
      "Leads creative & visual direction",
      "Owns brand identity, colors & typography",
      "Oversees UI/UX & user experience",
      "Ensures consistent, engaging product design",
    ],
    image: "/creators/nitin.jpg",
    imagePosition: "center 20%",
    accent: "#6366f1",
    socials: {
      github: "https://github.com/nitinmohan18",
      linkedin: "https://linkedin.com/in/nitin-mohan-9251ab328",
      twitter: "https://x.com/nitinmohan18",
      instagram: "https://www.instagram.com/nitin__.pandey/",
      portfolio: "https://nitinpandey-portfolio.vercel.app/",
      email: "mailto:mohannitin494@gmail.com",
    },
  },
  {
    id: "ramoo",
    name: "Ramoo Kachhee",
    badge: "Co-Founder",
    role: "Operations Lead · Full Stack Developer",
    highlights: [
      "Leads operations, coordination & growth",
      "Drives community & partnerships",
      "Contributes to platform development",
      "Manages academic & learning resources",
    ],
    image: "/creators/ramoo.jpg",
    imagePosition: "center 20%",
    accent: "#06b6d4",
    socials: {
      github: "https://github.com/RamuuXfree",
      linkedin: "https://www.linkedin.com/in/ramoo-kachhee-9b1616405/",
      instagram: "https://www.instagram.com/frrr_ace/",
      email: "mailto:ramoo@hyperlearning.tech",
    },
  },
];

export default function TeamPage() {
  return (
    <main className="min-h-[calc(100vh-72px)] bg-background pb-16">
      <TeamRevealGrid
        eyebrow="Meet the Team"
        title="The People Behind"
        titleHighlight="Hyper Learning"
        description="A small team of dedicated individuals working together to make engineering education more accessible and effective through AI-powered learning."
        members={teamMembers}
        autoPlay
        rotationInterval={3200}
      />

      {/* Bottom CTA */}
      <section className="mx-auto max-w-4xl px-6 pt-8 text-center lg:pt-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute left-1/2 top-1/2 -z-10 h-[150px] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-blue-500/10 blur-[80px] dark:bg-blue-500/20" />

          <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-[3.5rem]">
            <span className="bg-gradient-to-b from-slate-900 to-slate-500 bg-clip-text text-transparent dark:from-white dark:to-slate-400">
              Want to Join the Team?
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-600 dark:text-slate-300">
            Hyper Learning is open-source and community-driven.
            <br className="hidden sm:block" />
            Contributions are always welcome!
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <a
              href="https://github.com/imuniqueshiv/HyperLearningTech"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(37,99,235,0.2)] dark:bg-white dark:text-slate-900 dark:hover:shadow-[0_0_30px_rgba(37,99,235,0.4)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <FaGithub
                size={18}
                className="relative z-10 transition-transform duration-300 group-hover:rotate-12 group-hover:text-white"
              />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                View on GitHub
              </span>
            </a>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-transparent px-7 py-3 text-sm font-semibold text-slate-900 transition-all duration-300 hover:scale-105 hover:bg-slate-50 dark:border-white/10 dark:text-white dark:hover:bg-white/5"
            >
              <Mail className="h-4 w-4 text-slate-400 transition-colors group-hover:text-blue-500 dark:group-hover:text-cyan-400" />
              Contact Us
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
