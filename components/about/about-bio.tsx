"use client";

import { type FC, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { fadeInUp } from "@/animations/scroll-animations";
import { HERO_LOCATION, HERO_MONOGRAM, HERO_NAME } from "@/constants/hero-constants";

const HighlightPill: FC<{ children: ReactNode }> = ({ children }) => (
  <span className="inline-block rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-lavender/60 hover:bg-royal/25 hover:shadow-[0_0_16px_rgba(122,87,219,0.35)]">
    {children}
  </span>
);

export const AboutBio: FC = () => {
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const rotateX = useSpring(useTransform(pointerY, [0, 1], [6, -6]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-8, 8]), {
    stiffness: 180,
    damping: 20,
  });

  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${glowX}% ${glowY}%, rgba(122,87,219,0.18), transparent 45%)`;

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - bounds.left) / bounds.width;
    const ny = (event.clientY - bounds.top) / bounds.height;
    pointerX.set(nx);
    pointerY.set(ny);
    glowX.set(nx * 100);
    glowY.set(ny * 100);
  };

  const handleLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <div style={{ perspective: "1200px" }} className="lg:col-span-7">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeInUp}
        transition={{ duration: 0.7 }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="glass gradient-border relative overflow-hidden p-7 md:p-9 will-change-transform"
      >
        <motion.div
          aria-hidden
          style={{ backgroundImage: spotlight }}
          className="pointer-events-none absolute inset-0"
        />

        <div className="relative z-10">
          <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-neutral-400">
            — Who I Am
          </p>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-royal to-coral text-sm font-black text-white shadow-lg shadow-coral/20">
                {HERO_MONOGRAM}
              </span>
              <h3 className="text-lg font-bold text-white md:text-xl">
                {HERO_NAME} · {HERO_LOCATION}
              </h3>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/[0.08] px-3 py-1 text-xs text-mint">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
              Open to internships
            </span>
          </div>

          <p className="text-base leading-relaxed text-neutral-300 md:text-lg">
            I&apos;m deeply interested in{" "}
            <HighlightPill>AI and Machine Learning</HighlightPill>. I{" "}
            <HighlightPill>read a lot about technology</HighlightPill> and
            regularly follow tech and other news. I&apos;ve failed many times,
            but I <HighlightPill>never gave up</HighlightPill>. Each failure
            showed me my mistakes, and I{" "}
            <HighlightPill>learned from them</HighlightPill> and got back up.
          </p>

          <div className="mt-6 space-y-2.5">
            <div className="group flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-lavender/40 hover:bg-white/[0.05]">
              <div>
                <p className="text-sm font-semibold text-white">
                  2nd Prize — College Hackathon
                </p>
                <p className="text-xs text-neutral-400">
                  IF ELSE AI · Team of 5
                </p>
              </div>
              <span className="text-xs text-neutral-400 group-hover:text-white">
                August 2026
              </span>
            </div>

            <div className="group flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-aqua/40 hover:bg-white/[0.05]">
              <div>
                <p className="text-sm font-semibold text-white">
                  B.Tech CSE (3rd Year) · CGPA 8.54
                </p>
                <p className="text-xs text-neutral-400">
                  Srinivasa Ramanujan Institute of Technology (SRIT)
                </p>
              </div>
              <span className="text-xs text-neutral-400 group-hover:text-white">
                2024 – Present
              </span>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span>View Resume</span>
              <span aria-hidden>↗</span>
            </a>
            <a href="#work" className="btn-ghost">
              <span>See past work</span>
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
