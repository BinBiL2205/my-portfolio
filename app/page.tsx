"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Jokes } from "@/components/Jokes";
import { Contact } from "@/components/Contact";

const TOTAL_CHARACTERS = 5;

export default function HomePage() {
  const [foundIds, setFoundIds] = useState<string[]>([]);

  const markFound = (id: string) => {
    setFoundIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero
          found={foundIds.includes("hero")}
          onFound={() => markFound("hero")}
        />
        <Projects
          found={foundIds.includes("projects")}
          onFound={() => markFound("projects")}
        />
        <About
          found={foundIds.includes("about")}
          onFound={() => markFound("about")}
        />
        <Jokes
          found={foundIds.includes("jokes")}
          onFound={() => markFound("jokes")}
        />
        <Contact
          found={foundIds.includes("contact")}
          onFound={() => markFound("contact")}
          foundCount={foundIds.length}
          totalCount={TOTAL_CHARACTERS}
        />
      </main>
    </>
  );
}
