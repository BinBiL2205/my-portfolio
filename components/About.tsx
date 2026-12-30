"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Code2, GitCommitHorizontal, Layers } from "lucide-react";
import { PeekCharacter } from "./PeekCharacter";

type AboutProps = {
  found: boolean;
  onFound: () => void;
};

const cards = [
  {
    title: "Tech Stack",
    icon: Layers,
    span: "md:col-span-2",
    body: "Membangun aplikasi web dengan TypeScript, fokus pada backend dan desain database.",
    tags: ["TypeScript", "NestJS", "Next.js", "PostgreSQL", "Docker"],
  },
  {
    title: "Experiences",
    icon: Briefcase,
    span: "md:col-span-1",
    body: "[Placeholder: Nama perusahaan, periode, dan kontribusi backend.]",
  },
  {
    title: "Little Projects",
    icon: Code2,
    span: "md:col-span-1",
    body: "[Placeholder: Daftar eksperimen, CLI tools, atau mini API.]",
  },
  {
    title: "Playground",
    icon: GitCommitHorizontal,
    span: "md:col-span-2",
    body: "[Placeholder: Contribution heatmap GitHub]",
    heatmap: true,
  },
];

export function About({ found, onFound }: AboutProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative mx-auto max-w-[1080px] px-4 sm:px-6 py-12 sm:py-22"
    >
      <PeekCharacter id="about" side="left" found={found} onFound={onFound} />

      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          02 / About
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text">
          A{" "}
          <span className="font-mono font-normal text-muted-foreground"></span>{" "}
          <span className="font-mono text-emerald-500">byte</span> of me{" "}
          <span className="text-sm font-mono font-normal text-muted-foreground">
            // 8 bits, to be exact
          </span>
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              className={`rounded-[12px] border border-line bg-card p-5 sm:p-6 ${card.span}`}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
            >
              <div className="mb-3 flex items-center gap-2.5">
                <Icon className="h-4 w-4 text-accent" />
                <h3 className="font-mono text-sm font-medium text-text">
                  {card.title}
                </h3>
              </div>
              <p className="text-sm text-text-muted leading-relaxed">
                {card.body}
              </p>

              {card.tags && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-xs text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {card.heatmap && (
                <div
                  aria-hidden="true"
                  className="mt-4 grid grid-cols-12 gap-1.5"
                >
                  {Array.from({ length: 36 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-4 rounded-[3px] border border-line/50 ${
                        i % 7 === 0
                          ? "bg-accent/70"
                          : i % 4 === 0
                            ? "bg-accent/35"
                            : "bg-bg"
                      }`}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
