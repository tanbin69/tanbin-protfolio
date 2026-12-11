"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Calendar,
  ExternalLink,
  FileImage,
  Maximize2,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { ACHIEVEMENT } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

interface AchievementsProps {
  certificateImagePath: string | null;
}

export function Achievements({ certificateImagePath }: AchievementsProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <section id="achievements" className="relative border-t border-[#505081]/20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements"
          title="Hackathon Recognition & Milestone"
          description="Building under pressure with Team NoName and turning an idea into a winning prototype at BAIUST CSE Fest 2025."
        />

        <Reveal className="glass-surface relative overflow-hidden rounded-3xl p-6 sm:p-10 border-[#8686AC]/55 shadow-[0_20px_60px_rgba(9,8,48,0.65)]">
          {/* Subtle top-right glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-400/10 blur-[80px]"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Award Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3">
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-300/40 bg-gradient-to-br from-amber-400/20 to-[#272757] text-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.2)]"
                >
                  <Trophy className="h-7 w-7" />
                </motion.div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                    Hackathon Champion
                  </span>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#F4F5FB]">
                    {ACHIEVEMENT.award}
                  </h3>
                </div>
              </div>

              <p className="text-base text-[#C8C9E2]/90 leading-relaxed">
                {ACHIEVEMENT.summary}
              </p>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="rounded-2xl border border-[#505081]/50 bg-[#0F0E47]/70 p-4">
                  <div className="flex items-center gap-2 text-xs text-[#8686AC]">
                    <Award className="h-3.5 w-3.5" />
                    <span>Event</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#F4F5FB]">
                    {ACHIEVEMENT.event}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#505081]/50 bg-[#0F0E47]/70 p-4">
                  <div className="flex items-center gap-2 text-xs text-[#8686AC]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Date</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#F4F5FB]">
                    {ACHIEVEMENT.date}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#505081]/50 bg-[#0F0E47]/70 p-4">
                  <div className="flex items-center gap-2 text-xs text-[#8686AC]">
                    <Users className="h-3.5 w-3.5" />
                    <span>Team</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#F4F5FB]">
                    {ACHIEVEMENT.team}
                  </p>
                </div>
              </div>

              {/* Featured Project Links */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#505081] to-[#3B3B70] px-5 py-3 text-sm font-semibold text-white border border-[#8686AC]/55 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8686AC]"
                >
                  <span>Featured Project: Pro Hub</span>
                </a>
                <a
                  href={ACHIEVEMENT.projectRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#505081]/70 bg-[#0F0E47]/75 px-4 py-3 text-sm font-medium text-[#E2E4F3] hover:border-[#8686AC] hover:text-white transition-colors"
                >
                  <span>Inspect Repository</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Certificate Preview */}
            <div className="lg:col-span-5">
              {certificateImagePath ? (
                <div className="group relative rounded-2xl border border-[#8686AC]/50 bg-[#090830] p-3 shadow-xl">
                  <div className="relative overflow-hidden rounded-xl border border-[#505081]/40">
                    <Image
                      src={certificateImagePath}
                      alt="BAIUST CSE Fest 2025 Hackathon Winner Certificate — Tanbin Ahamed Bhuyan"
                      width={960}
                      height={680}
                      className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1">
                    <span className="text-xs font-medium text-[#C8C9E2]">
                      Official Achievement Certificate
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#272757] px-2.5 py-1 text-xs font-medium text-[#F4F5FB] border border-[#505081]/60 hover:border-[#8686AC] cursor-pointer"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Preview</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#8686AC]/55 bg-[#090830]/75 p-6 text-center shadow-inner">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#505081]/60 bg-[#272757]/70 text-amber-300">
                    <FileImage className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F5FB]">
                    Certificate Preview Slot
                  </p>
                  <p className="mt-1 text-xs font-medium text-amber-300/90">
                    {ACHIEVEMENT.award} • {ACHIEVEMENT.event}
                  </p>
                  <p className="mt-3 text-xs text-[#C8C9E2]/80 leading-relaxed">
                    Add your certificate scan as{" "}
                    <code className="rounded bg-[#272757] px-1.5 py-0.5 font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#F4F5FB]">
                      public/images/hackathon-certificate.jpg
                    </code>{" "}
                    (or <code className="font-[family-name:var(--font-jetbrains-mono)]">.png</code>)
                    and it will render automatically with full-screen preview here.
                  </p>
                  <div className="mt-5 rounded-xl border border-[#505081]/45 bg-[#272757]/40 p-3 text-left text-[11px] text-[#C8C9E2] space-y-1">
                    <p>
                      <span className="text-[#8686AC]">Recipient:</span> Tanbin Ahamed Bhuyan
                    </p>
                    <p>
                      <span className="text-[#8686AC]">Category:</span> Junior Category (Winner)
                    </p>
                    <p>
                      <span className="text-[#8686AC]">Project:</span> {ACHIEVEMENT.projectName}
                    </p>
                    <p>
                      <span className="text-[#8686AC]">Team:</span> {ACHIEVEMENT.team} •{" "}
                      {ACHIEVEMENT.date}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Certificate Lightbox */}
      <AnimatePresence>
        {lightboxOpen && certificateImagePath ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090830]/90 backdrop-blur-md p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="BAIUST CSE Fest 2025 Hackathon Certificate"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl border border-[#8686AC]/50 bg-[#0F0E47] p-3"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close certificate preview"
                className="absolute -top-3 -right-3 rounded-full bg-[#272757] border border-[#8686AC]/60 p-2 text-white shadow-lg hover:bg-[#505081] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <Image
                src={certificateImagePath}
                alt="BAIUST CSE Fest 2025 Hackathon Winner Certificate"
                width={1200}
                height={850}
                className="w-full max-h-[82vh] object-contain rounded-xl"
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
