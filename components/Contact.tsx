"use client";

import { Check, Copy, FileText, Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { PeekCharacter } from "./PeekCharacter";

type ContactProps = {
  found: boolean;
  onFound: () => void;
  foundCount: number;
  totalCount: number;
};

const PLACEHOLDER_EMAIL = "nabil0522work@gmail.com";

export function Contact({
  found,
  onFound,
  foundCount,
  totalCount,
}: ContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PLACEHOLDER_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-[1080px] px-4 sm:px-6 pt-14 sm:pt-24 pb-20"
    >
      <div className="rounded-[12px] border border-line bg-card p-6 sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              04 / Contact
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text">
              <span className="font-mono text-emerald-500">GET</span> in touch
            </h2>
            <p className="text-sm sm:text-base text-text-muted max-w-md">
              Open to fullstack &amp; backend roles, internships, freelance
              projects, or just a good chat about APIs and database design.
            </p>
          </div>

          <div className="rounded-[12px] border border-dashed border-accent-line/70 bg-bg px-4 py-2.5 font-mono text-xs text-accent">
            {foundCount}/{totalCount} characters found
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center justify-between gap-2 rounded-[12px] border border-line bg-bg px-4 py-3 text-sm text-text hover:border-accent-line transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="flex items-center gap-2 truncate">
              <Mail className="h-4 w-4 text-accent shrink-0" />
              <span className="truncate font-mono text-xs">
                {PLACEHOLDER_EMAIL}
              </span>
            </span>
            {copied ? (
              <Check className="h-4 w-4 text-accent shrink-0" />
            ) : (
              <Copy className="h-4 w-4 text-text-muted shrink-0" />
            )}
          </button>

          <a
            href="https://github.com/BinBiL2205"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-[12px] border border-line bg-bg px-4 py-3 font-mono text-xs text-text hover:border-accent-line transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent min-w-0"
          >
            <Github className="h-4 w-4 text-accent shrink-0" />
            <span className="truncate">github.com/BinBiL2205</span>
          </a>

          <a
            href="https://www.linkedin.com/in/bintang-mutahari-453842190"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-[12px] border border-line bg-bg px-4 py-3 font-mono text-xs text-text hover:border-accent-line transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent min-w-0"
          >
            <Linkedin className="h-4 w-4 text-accent shrink-0" />
            <span className="truncate">Bintang Mutahari</span>
          </a>

          <a
            href="/cv/CV_ats%20(2).pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-[12px] border border-line bg-bg px-4 py-3 font-mono text-xs text-text hover:border-accent-line transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <FileText className="h-4 w-4 text-accent shrink-0" />
            Download CV (PDF)
          </a>
        </div>
      </div>

      <footer className="relative mt-12 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-line pt-6 font-mono text-xs text-text-muted">
        <PeekCharacter
          id="contact"
          side="right"
          found={found}
          onFound={onFound}
          className="-top-15 right-5 sm:-top-15 sm:right-6"
        />
        <span>© 2026 Nabil</span>
        <span>$ npm install nabil</span>
      </footer>
    </section>
  );
}
