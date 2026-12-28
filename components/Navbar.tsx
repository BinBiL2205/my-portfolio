"use client";

import Link from "next/link";

const navItems = [
  { href: "#projects", label: "projects" },
  { href: "#about", label: "about" },
  { href: "#tebak-tebakan", label: "tebak-tebakan" },
  { href: "#contact", label: "contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1080px] items-center justify-between px-4 sm:px-6">
        <Link
          href="#top"
          className="font-mono text-sm font-medium tracking-tight text-text hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
        >
          nabil<span className="text-accent">.dev</span>
        </Link>

        <nav aria-label="Navigasi utama" className="flex items-center gap-4 sm:gap-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs sm:text-sm text-text-muted hover:text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
