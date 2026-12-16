"use client";

import { type FC } from "react";
import { HeroText } from "@/components/portfolio/hero-text";

export const Hero: FC = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden md:justify-start"
    >
      <HeroText />

      <a
        href="#about"
        className="reveal absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-2 text-[10px] tracking-[0.4em] uppercase text-neutral-400 hover:text-white transition-colors z-10"
        style={{ animationDelay: "calc(var(--intro-delay) + 1.2s)" }}
        aria-label="Scroll down"
      >
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/15">
          <span className="scroll-hint-sweep absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-coral to-transparent" />
        </span>
      </a>
    </section>
  );
};
