"use client";

import { projects } from "@/data/projects";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Network, Table2 } from "lucide-react";
import { useState } from "react";
import { PeekCharacter } from "./PeekCharacter";

type ProjectsProps = {
  found: boolean;
  onFound: () => void;
};

export function Projects({ found, onFound }: ProjectsProps) {
  const [activeId, setActiveId] = useState(projects[0].id);
  const [imageIndex, setImageIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const active = projects.find((p) => p.id === activeId) ?? projects[0];
  const images = active.images;
  const currentImage = images[imageIndex] ?? images[0];

  const handleSelectProject = (id: string) => {
    setActiveId(id);
    setImageIndex(0);
  };

  const handlePrevImage = () => {
    setImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    setImageIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-[1080px] px-4 sm:px-6 py-14 sm:py-24"
    >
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
              onClick={() => handleSelectProject(project.id)}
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
      <div className="relative">
        <PeekCharacter
          id="projects"
          side="left"
          found={found}
          onFound={onFound}
          className="top-12 -left-15 sm:-left-15"
          imgClassName="rotate-270"
        />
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
            {/* Screenshot gallery */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative overflow-hidden rounded-[12px] border border-line bg-bg group">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={currentImage}
                    alt={`${active.title} screenshot ${imageIndex + 1}`}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      aria-label="Previous screenshot"
                      className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-bg/85 text-text hover:border-accent-line hover:text-accent transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Next screenshot"
                      className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-bg/85 text-text hover:border-accent-line hover:text-accent transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <span className="absolute bottom-2 right-2 rounded-md border border-line bg-bg/85 px-2 py-0.5 font-mono text-[11px] text-text-muted">
                      {imageIndex + 1} / {images.length}
                    </span>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {images.map((img, idx) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setImageIndex(idx)}
                      aria-label={`View screenshot ${idx + 1}`}
                      className={`shrink-0 overflow-hidden rounded-[8px] border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        idx === imageIndex
                          ? "border-accent ring-1 ring-accent"
                          : "border-line opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt=""
                        aria-hidden="true"
                        className="h-12 w-20 object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}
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
                    Problem
                  </p>
                  <p className="text-xs sm:text-sm text-text-muted">
                    {active.problem}
                  </p>
                </div>
                <div className="rounded-[12px] border border-line bg-bg/50 p-3.5">
                  <p className="font-mono text-[11px] uppercase text-accent mb-1">
                    Role
                  </p>
                  <p className="text-xs sm:text-sm text-text-muted">
                    {active.role}
                  </p>
                </div>
                <div className="rounded-[12px] border border-line bg-bg/50 p-3.5 sm:col-span-2">
                  <p className="font-mono text-[11px] uppercase text-accent mb-1">
                    Output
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
      </div>
    </section>
  );
}
