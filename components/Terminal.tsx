"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const LINES = [
  "$ npm install nabil",
  "added 1 developer in 2s",
  "✔ backend, database, frontend ready",
  "$ ",
];

export function Terminal() {
  const prefersReduced = useReducedMotion();
  const fullText = LINES.join("\n");
  const [displayed, setDisplayed] = useState(prefersReduced ? fullText : "");
  const [done, setDone] = useState(Boolean(prefersReduced));

  useEffect(() => {
    if (prefersReduced) {
      setDisplayed(fullText);
      setDone(true);
      return;
    }

    let typeTimer: ReturnType<typeof setInterval> | undefined;
    let restartTimer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const startTyping = () => {
      if (cancelled) return;
      let index = 0;
      setDisplayed("");
      setDone(false);

      typeTimer = setInterval(() => {
        index += 1;
        setDisplayed(fullText.slice(0, index));
        if (index >= fullText.length) {
          if (typeTimer) clearInterval(typeTimer);
          setDone(true);
          restartTimer = setTimeout(startTyping, 5000);
        }
      }, 28);
    };

    startTyping();

    return () => {
      cancelled = true;
      if (typeTimer) clearInterval(typeTimer);
      if (restartTimer) clearTimeout(restartTimer);
    };
  }, [fullText, prefersReduced]);

  return (
    <div
      className="rounded-[12px] border border-line bg-card overflow-hidden"
      aria-label="Dekorasi terminal"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
        <span className="ml-2 font-mono text-xs text-text-muted">terminal — zsh</span>
      </div>
      <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm leading-relaxed text-text min-h-[120px] whitespace-pre-wrap">
        <span>{displayed}</span>
        <span
          aria-hidden="true"
          className={`inline-block w-2 h-4 align-middle bg-accent ml-0.5 ${
            done ? "animate-pulse" : ""
          }`}
        />
      </div>
    </div>
  );
}
