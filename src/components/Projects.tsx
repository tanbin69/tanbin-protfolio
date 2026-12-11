"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  Globe,
  Trophy,
  X,
} from "lucide-react";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All Projects");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const getFilterCount = (filter: ProjectCategory) =>
    filter === "All Projects"
      ? PROJECTS.length
      : PROJECTS.filter((project) => project.categories.includes(filter)).length;

  const filteredProjects =
    activeFilter === "All Projects"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  const spanFeaturedFull = filteredProjects.length >= 4;

  return (
    <section id="projects" className="relative border-t border-[#505081]/20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Verified Repositories & Builds"
            description="Every project below links directly to its GitHub repository with descriptions and technology stacks verified from source code."
          />

          {/* Filter Pills */}
          <Reveal delay={0.1} className="flex flex-wrap gap-2 lg:mb-12">
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              const count = getFilterCount(filter);
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#505081] text-white border border-[#8686AC]/80 shadow-[0_0_20px_rgba(80,80,129,0.45)]"
                      : "border border-[#505081]/50 bg-[#272757]/55 text-[#C8C9E2] hover:border-[#8686AC]/70 hover:text-white"
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                      isSelected
                        ? "bg-[#0F0E47]/65 text-[#F4F5FB]"
                        : "bg-[#0F0E47]/55 text-[#8686AC]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </Reveal>
        </div>

        {/* Projects Grid */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            filteredProjects.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout="position"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.26 }}
                className={`group glass-surface glass-surface-hover rounded-3xl overflow-hidden flex flex-col ${
                  project.featuredAward && spanFeaturedFull
                    ? "md:col-span-2 lg:col-span-3 border-[#8686AC]/65 shadow-[0_12px_40px_rgba(80,80,129,0.35)]"
                    : project.featuredAward
                      ? "border-[#8686AC]/65 shadow-[0_12px_40px_rgba(80,80,129,0.35)]"
                      : ""
                }`}
              >
                {/* Project Visual Preview Header */}
                <div className="relative border-b border-[#505081]/40 bg-[#090830]/85 overflow-hidden">
                  {project.previewImage ? (
                    <div
                      className={`grid grid-cols-1 sm:grid-cols-12 items-center bg-gradient-to-br from-[#e0f0ff] via-[#d3e8ff] to-[#c2e1ff] ${
                        spanFeaturedFull
                          ? "p-6 sm:px-8 sm:py-7 min-h-[230px]"
                          : "p-5 min-h-[210px]"
                      }`}
                    >
                      <div className="sm:col-span-7 pr-2 text-left">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F0E47] px-3 py-1 text-[11px] font-semibold text-amber-300 shadow">
                          <Trophy className="h-3.5 w-3.5" />
                          {project.featuredAward}
                        </span>
                        <h4 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-bold text-[#0F0E47]">
                          Procrastination Hub
                        </h4>
                        <p className="mt-1.5 max-w-xl text-xs sm:text-sm text-slate-700 leading-relaxed">
                          Student dashboard, Action Plan, Health &amp; BMI Tracker, and Aria AI chat built by Team NoName.
                        </p>
                      </div>
                      <div className="sm:col-span-5 relative h-44 sm:h-48 w-full flex justify-center mt-4 sm:mt-0">
                        <Image
                          src={project.previewImage}
                          alt="Procrastination Hub hero preview"
                          fill
                          sizes="(max-width: 640px) 100vw, 360px"
                          className="object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 sm:p-5 min-h-[170px] flex flex-col justify-between">
                     <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#505081]/35">
                        <div className="flex min-w-0 flex-1 items-center gap-1.5">
                          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#505081]" />
                          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#8686AC]/70" />
                          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#8686AC]/40" />
                          <span className="ml-2 min-w-0 truncate font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#8686AC]">
                            {project.previewCodeTitle}
                          </span>
                        </div>
                        <span className="max-w-[45%] shrink-0 truncate rounded-md bg-[#272757] px-2 py-0.5 text-[10px] font-medium text-[#C8C9E2]">
                          {project.fileCountLabel}
                        </span>
                      </div>
                      <pre className="mt-3 overflow-hidden font-[family-name:var(--font-jetbrains-mono)] text-[11px] leading-relaxed text-[#C8C9E2]/90 whitespace-pre-wrap break-words">
                        <code>{project.previewCodeSnippet}</code>
                      </pre>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[#8686AC]">
                        {project.subtitle}
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F5FB] group-hover:text-white transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <FolderGit2 className="h-5 w-5 text-[#8686AC] shrink-0 mt-1" />
                  </div>

                  <p className="mt-3 text-sm text-[#C8C9E2]/85 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#505081]/60 bg-[#0F0E47]/70 px-2.5 py-1 text-xs font-medium text-[#E2E4F3]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-auto pt-6">
                    <div className="pt-4 border-t border-[#505081]/40 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#505081]/80 px-4 py-2 text-xs sm:text-sm font-semibold text-white border border-[#8686AC]/45 transition-all duration-200 hover:bg-[#505081] hover:border-[#8686AC] cursor-pointer"
                    >
                      <Code2 className="h-4 w-4" />
                      <span>View Project</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live demo of ${project.title}`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#505081]/65 bg-[#0F0E47]/75 px-3 py-2 text-xs font-medium text-[#E2E4F3] hover:border-[#8686AC] hover:text-white transition-colors"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          <span>Live</span>
                        </a>
                      ) : null}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code on GitHub`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#505081]/65 bg-[#0F0E47]/75 px-3 py-2 text-xs font-medium text-[#E2E4F3] hover:border-[#8686AC] hover:text-white transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </a>
                    </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090830]/80 backdrop-blur-md p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface w-full max-w-2xl rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  {selectedProject.featuredAward ? (
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 px-3 py-1 text-xs font-semibold text-amber-300">
                      <Trophy className="h-3.5 w-3.5" />
                      {selectedProject.featuredAward}
                    </span>
                  ) : null}
                  <h3
                    id="project-modal-title"
                    className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F4F5FB]"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-[#8686AC] mt-1">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="rounded-xl border border-[#505081]/60 bg-[#0F0E47]/70 p-2 text-[#C8C9E2] hover:text-white hover:border-[#8686AC] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-sm sm:text-base text-[#C8C9E2]/90 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8686AC] mb-3">
                  Verified Repository Highlights
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#E2E4F3]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#8686AC] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl border border-[#505081]/45 bg-[#090830]/90 p-4">
                <p className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-[#8686AC] mb-2">
                  {selectedProject.previewCodeTitle}
                </p>
                <pre className="overflow-x-auto font-[family-name:var(--font-jetbrains-mono)] text-xs leading-relaxed text-[#E2E4F3]">
                  <code>{selectedProject.previewCodeSnippet}</code>
                </pre>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#505081]/40">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#505081]/60 bg-[#272757]/70 px-2.5 py-1 text-xs font-medium text-[#E2E4F3]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#8686AC]/60 bg-[#272757] px-4 py-2 text-sm font-semibold text-white hover:bg-[#505081]"
                    >
                      <Globe className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  ) : null}
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#505081] px-4 py-2 text-sm font-semibold text-white hover:bg-[#62629A]"
                  >
                    <Github className="h-4 w-4" />
                    <span>Open GitHub Repo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
