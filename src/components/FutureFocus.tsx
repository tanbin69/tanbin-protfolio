"use client";

import { Database, Layers, LayoutTemplate } from "lucide-react";
import { FUTURE_FOCUS } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const ICONS = {
  fullstack: Layers,
  database: Database,
  uiux: LayoutTemplate,
} as const;

export function FutureFocus() {
  return (
    <section id="aim" className="relative border-t border-[#505081]/20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Future Interests"
          title="What I Aim to Build"
          description="Areas I am actively developing skills toward as an aspiring software engineer—focusing on architecture, data integrity, and thoughtful user interfaces."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FUTURE_FOCUS.map((item, idx) => {
            const Icon = ICONS[item.id as keyof typeof ICONS] ?? Layers;
            return (
              <Reveal
                key={item.id}
                delay={idx * 0.08}
                className="glass-surface glass-surface-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#505081]/60 bg-[#0F0E47]/80 text-[#8686AC] mb-5">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F5FB]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#C8C9E2]/85 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#505081]/40 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[#505081]/50 bg-[#0F0E47]/65 px-2.5 py-1 text-xs font-medium text-[#C8C9E2]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
