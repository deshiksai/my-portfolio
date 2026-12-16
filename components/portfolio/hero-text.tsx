"use client";

import { type CSSProperties, type FC } from "react";
import { FlipWords } from "@/components/portfolio/flip-words";
import { InteractiveName } from "@/components/portfolio/interactive-name";
import {
  FLIP_WORDS,
  HERO_LOCATION,
  HERO_NAME,
  HERO_ROLE,
  HERO_STATUS,
} from "@/constants/portfolio-constants";

const delay = (seconds: number): CSSProperties => ({
  animationDelay: `calc(var(--intro-delay) + ${seconds}s)`,
});

export const HeroText: FC = () => {
  return (
    <div className="z-10 flex w-full max-w-5xl flex-col justify-center pt-24 pb-16 text-center md:min-h-screen md:pt-20 md:pb-12 md:text-left">
      <div className="hidden flex-col md:flex c-space">
        <div
          className="reveal mb-6 inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-midnight/70 px-3.5 py-1.5 backdrop-blur-md"
          style={delay(0.05)}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-mint animate-ping opacity-75" />
            <span className="relative h-2 w-2 rounded-full bg-mint" />
          </span>
          <span className="text-xs tracking-[0.2em] text-neutral-200">
            {HERO_STATUS}
          </span>
        </div>

        <p
          className="reveal text-2xl font-light text-neutral-300 lg:text-3xl"
          style={delay(0.12)}
        >
          Hi, I&apos;m
        </p>

        <div className="reveal mt-1" style={delay(0.19)}>
          <InteractiveName
            text={HERO_NAME}
            className="text-6xl font-black leading-[0.98] tracking-tight text-white lg:text-[6.25rem]"
          />
        </div>

        <div
          className="reveal mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-2xl font-semibold text-neutral-200 lg:text-3xl"
          style={delay(0.28)}
        >
          <span>{HERO_ROLE}</span>
          <span className="text-neutral-400">·</span>
          <FlipWords
            words={[...FLIP_WORDS]}
            className="font-bold text-gradient"
          />
        </div>

        <div className="reveal mt-8 flex flex-wrap gap-4" style={delay(0.36)}>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <span>Resume</span>
            <span aria-hidden>→</span>
          </a>
          <a href="#work" className="btn-ghost">
            <span>View My Work</span>
            <span aria-hidden>→</span>
          </a>
        </div>

        <p
          className="reveal mt-6 text-[11px] uppercase tracking-[0.25em] text-neutral-400"
          style={delay(0.44)}
        >
          Based in {HERO_LOCATION} · Open to internships
        </p>
      </div>

      <div className="flex flex-col space-y-4 px-5 md:hidden">
        <div
          className="reveal inline-flex items-center gap-2 self-center rounded-full border border-white/15 bg-midnight/70 px-3 py-1.5 backdrop-blur-md"
          style={delay(0.05)}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-mint animate-ping opacity-75" />
            <span className="relative h-2 w-2 rounded-full bg-mint" />
          </span>
          <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-200">
            {HERO_STATUS}
          </span>
        </div>

        <p
          className="reveal text-xl font-light text-neutral-300"
          style={delay(0.12)}
        >
          Hi, I&apos;m
        </p>

        <p
          className="reveal text-5xl font-black leading-none tracking-tight text-white"
          style={delay(0.19)}
        >
          {HERO_NAME}
        </p>

        <p
          className="reveal text-lg font-bold text-gradient leading-tight"
          style={delay(0.26)}
        >
          {HERO_ROLE}
        </p>

        <div className="reveal" style={delay(0.32)}>
          <FlipWords
            words={[...FLIP_WORDS]}
            className="font-bold text-neutral-200 text-2xl"
          />
        </div>

        <div
          className="reveal mt-4 flex flex-col items-center gap-3"
          style={delay(0.38)}
        >
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full"
          >
            <span>Resume</span>
            <span aria-hidden>→</span>
          </a>
          <a href="#work" className="btn-ghost w-full">
            <span>View My Work</span>
            <span aria-hidden>→</span>
          </a>
        </div>

        <p
          className="reveal pt-2 text-[10px] uppercase tracking-[0.22em] text-neutral-400"
          style={delay(0.44)}
        >
          Based in {HERO_LOCATION} · Open to internships
        </p>
      </div>
    </div>
  );
};
