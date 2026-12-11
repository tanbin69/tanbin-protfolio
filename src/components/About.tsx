"use client";

import Image from "next/image";
import { Award, BookOpen, Code2, GraduationCap, Layers, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const ACADEMIC_CARDS = [
  {
    label: "University",
    value: PERSONAL_INFO.education.institutionShort,
    detail: "Bangladesh Army International University of Science and Technology",
    icon: GraduationCap,
  },
  {
    label: "Department",
    value: "CSE",
    detail: PERSONAL_INFO.education.department,
    icon: Code2,
  },
  {
    label: "Current Semester",
    value: PERSONAL_INFO.education.semesterShort,
    detail: PERSONAL_INFO.education.academicPosition,
    icon: BookOpen,
  },
  {
    label: "CGPA",
    value: PERSONAL_INFO.education.cgpa,
    detail: "Consistent academic performance in BSc CSE",
    icon: Award,
  },
];

const FOCUS_PILLARS = [
  {
    title: "Competitive Programming & DSA",
    description:
      "Sharpening problem-solving intuition through C and C++, data structures, and algorithmic thinking.",
    icon: Sparkles,
  },
  {
    title: "Full-Stack Web Development",
    description:
      "Building practical applications with React, Next.js, Tailwind CSS, Django, and relational databases.",
    icon: Layers,
  },
];

export function About() {
  return (
    <section id="about" className="relative border-t border-[#505081]/20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Driven by Curiosity, Logic, and Practical Code"
          description="An aspiring software engineer focused on mastering computer science fundamentals and turning ideas into reliable web software."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Card */}
          <Reveal className="lg:col-span-7 glass-surface glass-surface-hover rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-4 pb-6 border-b border-[#505081]/40">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#8686AC]/50">
                <Image
                  src="/images/tanbin-profile.jpg"
                  alt="Tanbin Ahamed Bhuyan"
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F5FB]">
                  {PERSONAL_INFO.fullName}
                </h3>
                <p className="text-sm text-[#8686AC] mt-0.5">
                  {PERSONAL_INFO.education.degree} • {PERSONAL_INFO.education.academicPosition}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[#C8C9E2]/90 leading-relaxed text-[15px] sm:text-base">
              <p>{PERSONAL_INFO.shortBio}</p>
              <p>
                While I am early in my career without formal industry employment yet, I actively
                build practical experience through university coursework, personal full-stack and
                C++ projects, daily DSA practice, and competitive hackathon teamwork—including
                winning the Junior Category at the{" "}
                <span className="text-[#F4F5FB] font-medium">BAIUST CSE Fest 2025 Hackathon</span>.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FOCUS_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#505081]/40 bg-[#0F0E47]/65 p-4"
                  >
                    <div className="flex items-center gap-2.5 text-[#F4F5FB] font-semibold text-sm">
                      <Icon className="h-4 w-4 text-[#8686AC]" />
                      <span>{pillar.title}</span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#C8C9E2]/80 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Academic Info Cards Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {ACADEMIC_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal
                  key={card.label}
                  delay={index * 0.08}
                  className="glass-surface glass-surface-hover rounded-2xl p-5 flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#505081]/60 bg-[#0F0E47]/80 text-[#8686AC]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#8686AC]">
                      {card.label}
                    </p>
                    <p className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F4F5FB] mt-0.5">
                      {card.value}
                    </p>
                    <p className="text-xs text-[#C8C9E2]/80 mt-1 leading-snug">
                      {card.detail}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
