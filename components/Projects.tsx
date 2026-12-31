"use client";

import { projects } from "@/data/projects";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useEffect, useState } from "react";
import { PeekCharacter } from "./PeekCharacter";

type ProjectsProps = {
  found: boolean;
  onFound: () => void;
};

export function Projects({ found, onFound }: ProjectsProps) {
  const [activeId, setActiveId] = useState(projects[0].id);
  const [imageIndex, setImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const prefersReduced = useReducedMotion();
  const active = projects.find((p) => p.id === activeId) ?? projects[0];
  const images = active.images;
  const currentImage = images[imageIndex] ?? images[0];

  const handleSelectProject = (id: string) => {
    setActiveId(id);
    setImageIndex(0);
    setIsZoomed(false);
  };

  const handlePrevImage = () => {
    setImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    setImageIndex((prev) => (prev + 1) % images.length);
  };

  useEffect(() => {
    if (!isZoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsZoomed(false);
      if (e.key === "ArrowLeft") {
        setImageIndex((prev) => (prev - 1 + images.length) % images.length);
      }
      if (e.key === "ArrowRight") {
        setImageIndex((prev) => (prev + 1) % images.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isZoomed, images.length]);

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
          className="-top-13 right-4 lg:top-12 lg:-left-15 lg:right-auto"
          imgClassName="lg:rotate-270"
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
                <button
                  type="button"
                  onClick={() => setIsZoomed(true)}
                  aria-label="Zoom screenshot"
                  className="relative flex aspect-[16/10] w-full cursor-zoom-in items-center justify-center overflow-hidden bg-bg p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <img
                    src={currentImage}
                    alt={`${active.title} screenshot ${imageIndex + 1}`}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-bg/85 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </button>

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
                        className="h-12 w-20 bg-bg object-contain p-0.5"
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
                    {active.status ? "Output (target)" : "Output"}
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
        </motion.div>
      </AnimatePresence>
      </div>

      {/* Lightbox zoom modal */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${active.title} screenshot ${imageIndex + 1}`}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsZoomed(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setIsZoomed(false)}
              aria-label="Close zoomed image"
              className="fixed top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-text hover:border-accent-line hover:text-accent transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="h-5 w-5" />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrevImage();
                  }}
                  aria-label="Previous screenshot"
                  className="fixed left-2 sm:left-4 top-1/2 -translate-y-1/2 z-50 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-line bg-card/90 text-text hover:border-accent-line hover:text-accent transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNextImage();
                  }}
                  aria-label="Next screenshot"
                  className="fixed right-2 sm:right-4 top-1/2 -translate-y-1/2 z-50 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-line bg-card/90 text-text hover:border-accent-line hover:text-accent transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <img
              src={currentImage}
              alt={`${active.title} screenshot ${imageIndex + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[92vw] rounded-[12px] border border-line bg-bg object-contain shadow-2xl"
            />

            <span className="fixed bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-line bg-card/90 px-3 py-1 font-mono text-xs text-text-muted">
              {imageIndex + 1} / {images.length} · Esc untuk tutup
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
