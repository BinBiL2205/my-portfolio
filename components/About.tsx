"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Code2, GitCommitHorizontal, Layers } from "lucide-react";
import { GitHubCalendar } from "react-github-calendar";
import { PeekCharacter } from "./PeekCharacter";

type AboutProps = {
  found: boolean;
  onFound: () => void;
};

const experiences = [
  {
    role: "AI/NLP Intern",
    company: "PT Naraicoder Talenta Digital",
    location: "Palangkaraya",
    period: "Nov 2026 – Dec 2026",
    points: [
      "Documented, evaluated, and refined the workflow of a Hybrid Retrieval-Augmented Generation (RAG) system built with Python, TF-IDF, and IndoT5 for technical demonstration and implementation.",
      "Simplified system architecture and technical workflow explanations for both technical teams and non-technical stakeholders.",
    ],
  },
  {
    role: "Application Development Intern",
    company: "CV Ramzy Putra Pratama",
    location: "Kwitang, Central Jakarta",
    period: "Aug 2025 – Nov 2025",
    points: [
      "Collaborated on designing user interfaces and flows (UI/UX prototypes) for an internal Customer Relationship Management (CRM) system using Figma.",
      "Developed React-based frontend components for customer data management, interaction/lead tracking, and summary dashboards.",
    ],
  },
];

const cards = [
  {
    title: "Tech Stack",
    icon: Layers,
    span: "md:col-span-2",
    body: "Membangun aplikasi web dengan TypeScript, fokus pada backend dan desain database.",
    tags: ["TypeScript", "NestJS", "Next.js", "PostgreSQL", "Docker"],
    softSkills: [
      "Technical Communication",
      "Documentation",
      "System Breakdown",
      "Collaboration",
    ],
    hobbies: ["Valorant", "Sports", "Food"],
  },
  {
    title: "Little Projects",
    icon: Code2,
    span: "md:col-span-1",
    body: "Beberapa eksperimen di luar project utama:",
    list: [
      { label: "UI/UX Design (College)", status: "Done" },
      { label: "Roblox Game", status: "Planned · Jan / early year" },
    ],
  },
  {
    title: "Experiences",
    icon: Briefcase,
    span: "md:col-span-3",
    experiences,
  },
  {
    title: "Playground",
    icon: GitCommitHorizontal,
    span: "md:col-span-3",
    body: "Live GitHub contributions (@BinBiL2205)",
    heatmap: true,
  },
];

export function About({ found, onFound }: AboutProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative mx-auto max-w-[1080px] px-4 sm:px-6 py-13 sm:py-23"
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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              className={`min-w-0 overflow-hidden rounded-[12px] border border-line bg-card p-5 sm:p-6 ${card.span}`}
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
              {card.body && (
                <p className="text-sm text-text-muted leading-relaxed">
                  {card.body}
                </p>
              )}

              {card.list && (
                <ul className="mt-4 space-y-2">
                  {card.list.map((item) => (
                    <li
                      key={item.label}
                      className="rounded-[10px] border border-line bg-bg/50 px-3 py-2.5 space-y-1"
                    >
                      <p className="text-sm font-medium text-text">
                        {item.label}
                      </p>
                      <p className="font-mono text-[11px] text-accent">
                        {item.status}
                      </p>
                    </li>
                  ))}
                </ul>
              )}

              {card.experiences && (
                <div className="grid gap-4 md:grid-cols-2">
                  {card.experiences.map((exp) => (
                    <div
                      key={`${exp.company}-${exp.period}`}
                      className="rounded-[12px] border border-line bg-bg/50 p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-semibold text-text">
                            {exp.role}
                          </h4>
                          <p className="font-mono text-xs text-text-muted">
                            {exp.company} · {exp.location}
                          </p>
                        </div>
                        <span className="rounded-full border border-accent-line/60 bg-card px-2.5 py-0.5 font-mono text-[11px] text-accent">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-text-muted leading-relaxed list-disc pl-4">
                        {exp.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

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

              {card.softSkills && (
                <div className="mt-5 pt-4 border-t border-line/70 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent mr-1">
                      Soft Skills
                    </span>
                    {card.softSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-line bg-bg/60 px-2.5 py-0.5 font-mono text-[11px] text-text-muted"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  {card.hobbies && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-accent mr-1">
                        Hobbies
                      </span>
                      {card.hobbies.map((hobby) => (
                        <span
                          key={hobby}
                          className="rounded-full border border-dashed border-line bg-bg/40 px-2.5 py-0.5 font-mono text-[11px] text-text-muted"
                        >
                          {hobby}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {card.heatmap && (
                <div className="mt-4 w-full max-w-full overflow-x-auto pb-2">
                  <GitHubCalendar
                    username="BinBiL2205"
                    colorScheme="dark"
                    theme={{
                      dark: [
                        "#161D1A",
                        "#4A3D12",
                        "#7A5E14",
                        "#9C700E",
                        "#BDA32D",
                      ],
                    }}
                    fontSize={12}
                    blockSize={12}
                    blockMargin={4}
                  />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
