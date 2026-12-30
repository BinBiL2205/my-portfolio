"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Database,
  Globe,
  Send,
  Server,
} from "lucide-react";
import { useState } from "react";
import { PeekCharacter } from "./PeekCharacter";
import { Terminal } from "./Terminal";

type HeroProps = {
  found: boolean;
  onFound: () => void;
};

const FLOW_STEPS = [
  {
    id: "client",
    label: "Client",
    icon: Globe,
    detail: "A request is sent from a browser or mobile app over HTTPS.",
  },
  {
    id: "api",
    label: "API",
    icon: Server,
    detail:
      "The server authenticates the user, validates input, and runs the business logic.",
  },
  {
    id: "database",
    label: "Database",
    icon: Database,
    detail:
      "Data is handled with indexed queries, safe transactions, and caching where needed.",
  },
  {
    id: "response",
    label: "Response",
    icon: Send,
    detail:
      "The result is returned as structured JSON with the appropriate status code.",
  },
];

export function Hero({ found, onFound }: HeroProps) {
  const [activeStep, setActiveStep] = useState(0);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative mx-auto max-w-[1080px] px-4 sm:px-6 pt-14 sm:pt-20 pb-14 sm:pb-24"
    >
      {/* Profile picture — top right below navbar */}
      <div className="absolute top-2 right-4 sm:top-4 sm:right-6 z-18 group">
        <div className="h-24 w-[78px] sm:h-28 sm:w-[90px] overflow-hidden rounded-[50%] border-2 border-accent-line bg-card shadow-md transition-transform duration-200 group-hover:scale-105 group-hover:border-accent">
          <img
            src="/images/profile/howitfeel.jpeg"
            alt="Nabil profile picture"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <span
          role="tooltip"
          className="pointer-events-none absolute right-0 top-full mt-2 whitespace-nowrap rounded-[8px] border border-accent-line bg-card px-2.5 py-1 font-mono text-[11px] text-accent opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100"
        >
          Hi, I&apos;m Nabil
        </span>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <motion.div
          className="lg:col-span-7 space-y-6"
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 font-mono text-xs text-text-muted">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            OPEN TO WORK · Backend &amp; Fullstack
          </p>

          <h1 className="text-[36px] sm:text-[48px] lg:text-[60px] font-semibold leading-[1.08] tracking-tight text-text">
            Fullstack developer | Freelancer | Backend engineer
          </h1>

          <p className="max-w-xl text-base sm:text-lg text-text-muted leading-relaxed">
            Focused on API architecture, database design, and system
            reliability. I build backend services that are fast, maintainable,
            and ready to scale — Honestly, I started with good vibes. Now I&apos;m learning to back them up with good code.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-[12px] border border-accent-line bg-accent px-5 py-3 text-sm font-semibold text-bg hover:brightness-110 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              See my work
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-[12px] border border-line bg-card px-5 py-3 text-sm font-medium text-text hover:border-accent-line transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              contact
            </a>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-5"
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08, ease: "easeOut" }}
        >
          <div className="relative">
            <PeekCharacter
              id="hero"
              side="right"
              found={found}
              onFound={onFound}
              className="-top-14.5 right-4 sm:-top-14.5 sm:right-6"
            />
            <Terminal />
          </div>
        </motion.div>
      </div>

      {/* Alur request interaktif */}
      <div className="mt-12 rounded-[12px] border border-line bg-card p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
            Request Flow (click node)
          </span>
          <span className="font-mono text-xs text-accent">
            0{activeStep + 1} / 0{FLOW_STEPS.length}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          {FLOW_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;
            return (
              <div key={step.id} className="flex sm:flex-1 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`relative flex-1 flex items-center gap-2.5 rounded-[12px] border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? "border-accent-line bg-bg text-text"
                      : "border-line bg-bg/40 text-text-muted hover:text-text hover:border-line"
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_10px_#BDA32D]"
                    />
                  )}
                  <Icon
                    className={`h-4 w-4 shrink-0 ${isActive ? "text-accent" : ""}`}
                  />
                  <span className="font-mono text-xs sm:text-sm font-medium">
                    {step.label}
                  </span>
                </button>
                {idx < FLOW_STEPS.length - 1 && (
                  <ArrowRight className="hidden sm:block h-4 w-4 shrink-0 text-text-muted/60" />
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-4 rounded-[12px] border border-dashed border-line bg-bg/50 px-4 py-3 font-mono text-xs sm:text-sm text-text-muted">
          <span className="text-accent mr-2">→</span>
          {FLOW_STEPS[activeStep].detail}
        </p>
      </div>
    </section>
  );
}
