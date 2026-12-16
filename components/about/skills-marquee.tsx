"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { Marquee } from "@/components/portfolio/marquee";
import { SKILL_CHIPS } from "@/constants/skills-constants";

export const SkillsMarquee: FC = () => (
  <div className="mt-24">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-10 max-w-2xl"
    >
      <p className="text-eyebrow mb-3">— My Toolkit</p>
      <h3 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
        Skills &amp; <span className="text-gradient">learning stack.</span>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-neutral-300/85 md:text-base">
        Core languages, Python data basics, and developer tools I use across
        my coursework and projects.
      </p>
    </motion.div>

    <div className="relative overflow-hidden border-y border-white/10 py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <Marquee className="[--duration:34s] [--gap:1.5rem]" pauseOnHover>
        {SKILL_CHIPS.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-6 whitespace-nowrap text-2xl font-bold tracking-tight text-white/95 transition-colors hover:text-coral md:text-4xl"
          >
            <span>{skill}</span>
            <span className="text-lavender/60" aria-hidden>
              ·
            </span>
          </span>
        ))}
      </Marquee>

      <Marquee
        reverse
        className="mt-4 [--duration:40s] [--gap:1.5rem]"
        pauseOnHover
      >
        {[...SKILL_CHIPS].reverse().map((skill) => (
          <span
            key={`stroke-${skill}`}
            className="inline-flex items-center gap-6 whitespace-nowrap text-2xl font-bold tracking-tight text-transparent transition-all hover:text-white md:text-4xl"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.4)" }}
          >
            <span>{skill}</span>
            <span
              className="text-aqua/55"
              style={{ WebkitTextStroke: "0px" }}
              aria-hidden
            >
              ·
            </span>
          </span>
        ))}
      </Marquee>
    </div>
  </div>
);
