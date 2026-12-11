"use client";

import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";
import { TechIcon } from "./TechIcons";

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-[#505081]/20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills & Technologies"
          title="Technical Stack & Core Foundations"
          description="Languages, frameworks, databases, and engineering tools I actively study and apply across academic software, web applications, and problem-solving."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <Reveal
              key={category.id}
              delay={catIdx * 0.06}
              className="glass-surface glass-surface-hover rounded-3xl p-6 sm:p-7 flex flex-col"
            >
              <div className="mb-5">
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F5FB]">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#8686AC]">
                  {category.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {category.items.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 320, damping: 22 }}
                    className="group flex items-center gap-3.5 rounded-2xl border border-[#505081]/45 bg-[#0F0E47]/65 p-3.5 transition-colors duration-200 hover:border-[#8686AC]/75 hover:bg-[#272757]/75"
                  >
                    <motion.div
                      whileHover={{ rotate: [0, -6, 6, 0], scale: 1.08 }}
                      transition={{ duration: 0.35 }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#505081]/50 bg-[#272757]/80 shadow-inner"
                    >
                      <TechIcon iconKey={skill.iconKey} className="h-5 w-5" />
                    </motion.div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F4F5FB] leading-snug">
                        {skill.name}
                      </p>
                      <p className="text-[11px] text-[#8686AC] leading-tight mt-0.5">
                        {skill.context}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
