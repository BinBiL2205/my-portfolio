"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";
import { jokes } from "@/data/jokes";
import { PeekCharacter } from "./PeekCharacter";

type JokesProps = {
  found: boolean;
  onFound: () => void;
};

export function Jokes({ found, onFound }: JokesProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const current = jokes[index];

  const handleNext = () => {
    setFlipped(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % jokes.length);
    }, 150);
  };

  return (
    <section
      id="guess-the-answer"
      className="relative mx-auto max-w-[1080px] px-4 sm:px-6 py-14 sm:py-24"
    >
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          03 / Guess the Answer
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text">
          Take a break with some <span className="font-mono text-emerald-500">fun</span>
        </h2>
      </div>

      <div className="relative mx-auto max-w-xl" style={{ perspective: 1000 }}>
        <PeekCharacter
          id="jokes"
          side="right"
          found={found}
          onFound={onFound}
          className="-top-13 right-4 sm:-top-15 sm:right-6"
        />
        <div
          className={`relative min-h-[240px] sm:min-h-[200px] w-full transition-transform duration-300 preserve-3d ${
            flipped ? "rotate-y-180" : ""
          }`}
        >
          {/* Front */}
          <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-[12px] border border-line bg-card p-6">
            <span className="font-mono text-xs text-text-muted">
              Pertanyaan #{index + 1} / {jokes.length}
            </span>
            <p className="text-base sm:text-lg font-medium text-text leading-relaxed">
              {current.question}
            </p>
            <div>
              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="rounded-[12px] border border-accent-line bg-accent px-4 py-2 text-sm font-semibold text-bg hover:brightness-110 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Lihat jawaban
              </button>
            </div>
          </div>

          {/* Back */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-[12px] border border-accent-line bg-card p-6">
            <span className="font-mono text-xs text-accent">Jawaban</span>
            <p className="text-base sm:text-lg font-medium text-text leading-relaxed">
              {current.answer}
            </p>
            <div>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-[12px] border border-line bg-bg px-4 py-2 text-sm font-medium text-text hover:border-accent-line transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <RotateCw className="h-4 w-4" />
                Lagi dong
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
