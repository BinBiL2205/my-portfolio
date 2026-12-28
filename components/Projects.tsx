"use client";

import { projects } from "@/data/projects";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Image as ImageIcon, Network, Table2 } from "lucide-react";
import { useState } from "react";
import { PeekCharacter } from "./PeekCharacter";

type ProjectsProps = {
  found: boolean;
  onFound: () => void;
};

export function Projects({ found, onFound }: ProjectsProps) {
  const [activeId, setActiveId] = useState(projects[0].id);
  const prefersReduced = useReducedMotion();
  const active = projects.find((p) => p.id === activeId) ?? projects[0];

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-[1080px] px-4 sm:px-6 py-14 sm:py-24"
    >
      <PeekCharacter
        id="projects"
        side="right"
        found={found}
        onFound={onFound}
      />

      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          01 / Projects
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text">
          <span className="font-mono text-emerald-500">Live</span> builds
        </h2>
        <p className="text-sm sm:text-base text-text-muted">
          Change tab to see image layout, summary, 
          tech stack, architecture, and ERD.
        </p>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Daftar project"
        className="mb-6 flex flex-wrap gap-2 border-b border-line pb-4"
      >
        {projects.map((project) => {
          const isActive = project.id === activeId;
          return (
            <button
              key={project.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveId(project.id)}
              className={`inline-flex items-center gap-2 rounded-[12px] border px-4 py-2 font-mono text-xs sm:text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isActive
                  ? "border-accent-line bg-accent/15 text-text"
                  : "border-line bg-card text-text-muted hover:text-text"
              }`}
            >
              <span>{project.label}</span>
              {project.status && (
                <span className="rounded bg-bg px-1.5 py-0.5 text-[10px] text-accent border border-accent-line/60">
                  WIP
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          role="tabpanel"
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="rounded-[12px] border border-line bg-card p-5 sm:p-7 space-y-6"
        >
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Screenshot placeholder */}
            <div className="lg:col-span-6 overflow-hidden rounded-[12px] border border-dashed border-line bg-bg/60 group">
              <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 p-6 text-center transition-transform duration-300 group-hover:scale-[1.03]">
                <ImageIcon className="h-8 w-8 text-text-muted/60" />
                <span className="font-mono text-xs text-text-muted">
                  {active.imagePlaceholder}
                </span>
              </div>
            </div>

            {/* Meta */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-semibold text-text">
                    {active.title}
                  </h3>
                  {active.status && (
                    <span className="rounded-full border border-accent-line px-2.5 py-0.5 font-mono text-[11px] text-accent">
                      {active.status}
                    </span>
                  )}
                </div>
                <p className="text-sm sm:text-base text-text-muted">
                  {active.summary}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[12px] border border-line bg-bg/50 p-3.5">
                  <p className="font-mono text-[11px] uppercase text-accent mb-1">
                    Masalah
                  </p>
                  <p className="text-xs sm:text-sm text-text-muted">
                    {active.problem}
                  </p>
                </div>
                <div className="rounded-[12px] border border-line bg-bg/50 p-3.5">
                  <p className="font-mono text-[11px] uppercase text-accent mb-1">
                    Peran
                  </p>
                  <p className="text-xs sm:text-sm text-text-muted">
                    {active.role}
                  </p>
                </div>
                <div className="rounded-[12px] border border-line bg-bg/50 p-3.5 sm:col-span-2">
                  <p className="font-mono text-[11px] uppercase text-accent mb-1">
                    Hasil
                  </p>
                  <p className="text-xs sm:text-sm text-text-muted">
                    {active.result}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {active.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-xs text-text"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Diagram placeholders */}
          <div className="grid gap-4 sm:grid-cols-2 pt-2 border-t border-line">
            <div className="wireframe-box rounded-[12px] p-6 flex flex-col items-center justify-center gap-2 min-h-[140px]">
              <Network className="h-5 w-5 text-text-muted/70" />
              <span className="font-mono text-xs text-text-muted text-center">
                {active.architecturePlaceholder}
              </span>
            </div>
            <div className="wireframe-box rounded-[12px] p-6 flex flex-col items-center justify-center gap-2 min-h-[140px]">
              <Table2 className="h-5 w-5 text-text-muted/70" />
              <span className="font-mono text-xs text-text-muted text-center">
                {active.erdPlaceholder}
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
