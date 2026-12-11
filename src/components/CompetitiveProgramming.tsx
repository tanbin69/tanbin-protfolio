"use client";

import { Binary, Code, ExternalLink, Github, Terminal } from "lucide-react";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const CP_SNIPPET = `#include <bits/stdc++.h>
using namespace std;

// Focus: C++ problem solving, DSA & clean algorithmic logic
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // Practice repositories:
    // -> github.com/tanbin69/cpp-programming (30 solutions)
    // -> github.com/tanbin69/DSA-with-c-     (25+ C++ / DSA files)
    cout << "Keep solving. Keep improving.\\n";
    return 0;
}`;

const CP_PILLARS = [
  {
    title: "C & C++ Problem Solving",
    detail:
      "Using C++ STL, memory awareness, and clean control flow to translate algorithmic ideas into working solutions.",
    icon: Code,
  },
  {
    title: "Data Structures & OOP",
    detail:
      "Practicing dynamic arrays, object-oriented design, string manipulation, and core memory concepts.",
    icon: Binary,
  },
];

export function CompetitiveProgramming() {
  return (
    <section id="competitive-programming" className="relative border-t border-[#505081]/20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Competitive Programming"
          title="Sharpening Logic Through Algorithms & C++"
          description="Consistent algorithmic practice builds the analytical discipline behind every application I engineer."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Narrative */}
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="glass-surface rounded-3xl p-6 sm:p-8 space-y-5">
              <p className="text-sm sm:text-base text-[#C8C9E2]/90 leading-relaxed">
                My programming journey is rooted in{" "}
                <span className="text-[#F4F5FB] font-medium">C and C++</span>. Working through
                algorithmic exercises helps me break down unfamiliar constraints, watch for edge
                cases, and reason carefully about time and space behavior.
              </p>
              <p className="text-sm sm:text-base text-[#C8C9E2]/90 leading-relaxed">
                I document my problem-solving practice publicly on GitHub—spanning classic
                competitive programming exercises and foundational C++ data-structure and
                object-oriented implementations.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {CP_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#505081]/45 bg-[#0F0E47]/70 p-4"
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#F4F5FB]">
                        <Icon className="h-4 w-4 text-[#8686AC]" />
                        <span>{item.title}</span>
                      </div>
                      <p className="mt-2 text-xs text-[#C8C9E2]/80 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://github.com/tanbin69/cpp-programming"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#505081]/85 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white border border-[#8686AC]/50 hover:bg-[#505081] transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>cpp-programming</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-75" />
                </a>
                <a
                  href="https://github.com/tanbin69/DSA-with-c-"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#505081]/70 bg-[#0F0E47]/75 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#E2E4F3] hover:border-[#8686AC] hover:text-white transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>DSA-with-c-</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-75" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Terminal Decorative Widget */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-3xl border border-[#505081]/60 bg-[#090830] shadow-[0_24px_60px_rgba(9,8,48,0.85)] overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#505081]/45 bg-[#272757]/60 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-400/75" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/75" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/75" />
                  <span className="ml-2 inline-flex items-center gap-1.5 font-[family-name:var(--font-jetbrains-mono)] text-xs text-[#C8C9E2]">
                    <Terminal className="h-3.5 w-3.5 text-[#8686AC]" />
                    solution.cpp
                  </span>
                </div>
                <span className="rounded-md border border-[#505081]/60 bg-[#0F0E47] px-2.5 py-0.5 font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#8686AC]">
                  C++17
                </span>
              </div>

              <div className="p-5 sm:p-6 overflow-x-auto">
                <pre className="font-[family-name:var(--font-jetbrains-mono)] text-xs sm:text-[13px] leading-relaxed text-[#E2E4F3]">
                  <code>{CP_SNIPPET}</code>
                </pre>
              </div>

              <div className="border-t border-[#505081]/40 bg-[#0F0E47]/80 px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-[family-name:var(--font-jetbrains-mono)] text-[#8686AC]">
                <span>$ g++ -O2 -std=c++17 solution.cpp -o solution</span>
                <span className="text-emerald-300">status: ready</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
