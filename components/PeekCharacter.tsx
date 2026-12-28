"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";

type PeekCharacterProps = {
  id: string;
  side: "left" | "right";
  found: boolean;
  onFound: () => void;
};

export function PeekCharacter({ id, side, found, onFound }: PeekCharacterProps) {
  const [popped, setPopped] = useState(false);
  const [hidden, setHidden] = useState(false);
  const prefersReduced = useReducedMotion();

  if (hidden || (found && !popped)) {
    return null;
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (popped) return;
    setPopped(true);
    onFound();

    if (!prefersReduced) {
      const rect = e.currentTarget.getBoundingClientRect();
      confetti({
        particleCount: 28,
        spread: 55,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ["#BDA32D", "#E6ECE9", "#9C700E"],
      });
    }

    setTimeout(() => {
      setHidden(true);
    }, 2000);
  };

  return (
    <div
      className={`pointer-events-none absolute top-10 z-20 ${
        side === "right" ? "right-2 sm:right-4" : "left-2 sm:left-4"
      }`}
    >
      <motion.button
        type="button"
        aria-label={`Temukan karakter tersembunyi di ${id}`}
        onClick={handleClick}
        initial={false}
        animate={popped && !prefersReduced ? { y: [0, -14, 0] } : { y: 0 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-accent-line bg-card text-lg shadow-sm hover:border-accent transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span aria-hidden="true">{popped ? "😄" : "👀"}</span>
      </motion.button>

      {popped && (
        <div
          role="status"
          className={`absolute top-12 whitespace-nowrap rounded-[8px] border border-accent-line bg-card px-2.5 py-1 font-mono text-[11px] text-accent ${
            side === "right" ? "right-0" : "left-0"
          }`}
        >
          You found me! 😄
        </div>
      )}
    </div>
  );
}
