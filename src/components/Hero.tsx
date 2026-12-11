"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Hero() {
  const roles = PERSONAL_INFO.typingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const atWordEnd = !isDeleting && displayedText.length === currentRole.length;
    const atWordStart = isDeleting && displayedText.length === 0;
    const delay = atWordEnd ? 1600 : atWordStart ? 260 : isDeleting ? 38 : 72;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < currentRole.length) {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      } else if (atWordEnd) {
        setIsDeleting(true);
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      } else if (atWordStart) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, roles]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Subtle Blue Eclipse ambient glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="bg-eclipse-grid absolute inset-0 opacity-70" />
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.32, 0.44, 0.32],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-24 h-[440px] w-[440px] rounded-full bg-[#505081]/35 blur-[110px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.22, 0.34, 0.22],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#8686AC]/20 blur-[120px]"
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0F0E47] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#505081]/60 bg-[#272757]/65 px-4 py-1.5 text-xs font-medium text-[#E2E4F3] mb-6 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>BSc in CSE • {PERSONAL_INFO.education.institutionShort}</span>
              <span className="text-[#8686AC]">•</span>
              <span className="inline-flex items-center gap-1 text-[#8686AC]">
                <MapPin className="h-3 w-3" />
                Cumilla, BD
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F5FB] leading-[1.08]"
            >
              Tanbin Ahamed{" "}
              <span className="bg-gradient-to-r from-[#F4F5FB] via-[#C8C9E2] to-[#8686AC] bg-clip-text text-transparent">
                Bhuyan
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="mt-4 text-sm sm:text-base font-medium tracking-wide text-[#8686AC]"
            >
              {PERSONAL_INFO.heroHeadline}
            </motion.p>

            {/* Typing Effect Badge */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-[#505081]/50 bg-[#090830]/75 px-3.5 py-2.5 font-[family-name:var(--font-jetbrains-mono)] text-xs sm:text-sm md:text-base text-[#E2E4F3] shadow-inner"
            >
              <Terminal className="h-4 w-4 text-[#8686AC] shrink-0" />
              <span className="text-[#8686AC] shrink-0">$ role =</span>
              <span className="text-[#F4F5FB] text-left break-words">
                &quot;{displayedText}
                <span className="inline-block w-0.5 h-4 align-middle bg-[#8686AC] ml-0.5 animate-pulse" />
                &quot;
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="mt-6 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-[#C8C9E2]/90 leading-relaxed"
            >
              Computer Science and Engineering undergraduate passionate about{" "}
              <span className="text-[#F4F5FB] font-medium">competitive programming</span>,{" "}
              <span className="text-[#F4F5FB] font-medium">problem-solving</span>, and{" "}
              <span className="text-[#F4F5FB] font-medium">modern web application development</span>.
              Focused on writing clean code and building impactful software from the ground up.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#505081] to-[#3B3B70] px-6 py-3.5 text-sm font-semibold text-white border border-[#8686AC]/50 shadow-[0_8px_28px_rgba(80,80,129,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8686AC] hover:shadow-[0_12px_36px_rgba(134,134,172,0.4)]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#505081]/70 bg-[#272757]/55 px-6 py-3.5 text-sm font-semibold text-[#F4F5FB] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8686AC] hover:bg-[#272757]"
              >
                <Mail className="h-4 w-4 text-[#8686AC]" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38 }}
              className="mt-7 flex items-center justify-center lg:justify-start gap-3"
            >
              <span className="text-xs uppercase tracking-widest text-[#8686AC] mr-1">
                Connect
              </span>
              <a
                href={PERSONAL_INFO.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile of Tanbin Ahamed Bhuyan"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#505081]/55 bg-[#272757]/60 text-[#E2E4F3] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8686AC] hover:text-white hover:shadow-[0_0_20px_rgba(134,134,172,0.3)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile of Tanbin Ahamed Bhuyan"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#505081]/55 bg-[#272757]/60 text-[#E2E4F3] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8686AC] hover:text-white hover:shadow-[0_0_20px_rgba(134,134,172,0.3)]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                aria-label="Send email to Tanbin Ahamed Bhuyan"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#505081]/55 bg-[#272757]/60 text-[#E2E4F3] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8686AC] hover:text-white hover:shadow-[0_0_20px_rgba(134,134,172,0.3)]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Profile Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center order-1 lg:order-2"
          >
            <div className="relative">
              {/* Decorative Orbit Ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#505081]/50 via-[#272757]/20 to-[#8686AC]/45 blur-xl opacity-75"
              />
              <div className="relative rounded-[2rem] p-2 glass-surface shadow-[0_24px_60px_rgba(9,8,48,0.8)]">
                <div className="relative w-64 sm:w-72 lg:w-80 aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-[#8686AC]/35 bg-[#272757]">
                  <Image
                    src="/images/tanbin-profile.jpg"
                    alt="Tanbin Ahamed Bhuyan — CSE Student and Developer"
                    fill
                    priority
                    sizes="(max-width: 640px) 256px, (max-width: 1024px) 288px, 320px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F0E47]/90 via-[#0F0E47]/35 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-[#505081]/60 bg-[#0F0E47]/80 px-3.5 py-2 backdrop-blur-md">
                    <div>
                      <p className="text-xs font-semibold text-[#F4F5FB]">
                        6th Semester • CGPA 3.65
                      </p>
                      <p className="text-[11px] text-[#8686AC]">
                        BAIUST CSE Fest Winner
                      </p>
                    </div>
                    <span className="rounded-lg bg-[#505081]/60 px-2 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold text-[#F4F5FB]">
                      C++ / Web
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subtle scroll down cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-12 hidden lg:flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 rounded-full border border-[#505081]/45 bg-[#272757]/40 px-4 py-1.5 text-xs font-medium text-[#8686AC] hover:border-[#8686AC] hover:text-[#F4F5FB] transition-colors"
          >
            <span>Scroll to explore</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
