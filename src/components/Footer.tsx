"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#505081]/45 bg-[#090830]/75 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#272757] border border-[#505081]/60 font-[family-name:var(--font-space-grotesk)] text-xs font-bold text-[#F4F5FB]">
              {PERSONAL_INFO.initials}
            </span>
            <p className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#F4F5FB]">
              {PERSONAL_INFO.fullName}
            </p>
          </div>
          <p className="mt-1.5 text-xs sm:text-sm text-[#8686AC]">
            CSE Student • Aspiring Competitive Programmer • Web Application Developer
          </p>
          <p className="mt-2 text-xs text-[#8686AC]/80" suppressHydrationWarning>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.fullName}. Built with Next.js &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#505081]/55 bg-[#272757]/60 text-[#E2E4F3] hover:border-[#8686AC] hover:text-white transition-colors"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#505081]/55 bg-[#272757]/60 text-[#E2E4F3] hover:border-[#8686AC] hover:text-white transition-colors"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.contact.email}`}
            aria-label="Email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#505081]/55 bg-[#272757]/60 text-[#E2E4F3] hover:border-[#8686AC] hover:text-white transition-colors"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-[#505081]/60 bg-[#272757]/80 px-3.5 py-2.5 text-xs font-semibold text-[#F4F5FB] hover:border-[#8686AC] hover:bg-[#505081]/60 transition-colors cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
