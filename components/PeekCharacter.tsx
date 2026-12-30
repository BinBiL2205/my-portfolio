"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";

type PeekCharacterProps = {
  id: string;
  side: "left" | "right";
  found: boolean;
  onFound: () => void;
  className?: string;
  imgClassName?: string;
};

export function PeekCharacter({
  id,
  side,
  found,
  onFound,
  className,
  imgClassName,
}: PeekCharacterProps) {
  const [pose, setPose] = useState<"peek" | "surprise" | "smile">("peek");
  const [hidden, setHidden] = useState(false);
  const prefersReduced = useReducedMotion();
  const popped = pose !== "peek";

  if (hidden || (found && !popped)) {
    return null;
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (popped) return;
    setPose("surprise");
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
      setPose("smile");
    }, 350);

    setTimeout(() => {
      setHidden(true);
    }, 2000);
  };

  const imageSrc =
    pose === "peek"
      ? "/images/avatar-peek.png"
      : pose === "surprise"
        ? "/images/avatar-surprise.png"
        : "/images/avatar-smile.png";

  return (
    <div
      className={`pointer-events-none absolute z-20 ${
        className ??
        `top-4 sm:top-8 ${side === "right" ? "right-4 sm:right-8" : "left-4 sm:left-8"}`
      }`}
    >
      <motion.button
        type="button"
        aria-label={`Find hidden character in ${id}`}
        onClick={handleClick}
        initial={false}
        animate={popped && !prefersReduced ? { y: [0, -16, 0] } : { y: 0 }}
        transition={{ duration: 0.35 }}
        className={`pointer-events-auto flex h-14 w-14 sm:h-16 sm:w-16 items-end justify-center bg-transparent p-0 transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md ${
          side === "left" && !popped && !imgClassName ? "-scale-x-100" : ""
        }`}
      >
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          className={`h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] ${
            imgClassName ?? ""
          }`}
        />
      </motion.button>

      {popped && (
        <div
          role="status"
          className={`absolute -top-8 whitespace-nowrap rounded-[8px] border border-accent-line bg-card px-2.5 py-1 font-mono text-[11px] text-accent shadow-md ${
            side === "right" ? "right-0" : "left-0"
          }`}
        >
          You found me! 😄
        </div>
      )}
    </div>
  );
}
