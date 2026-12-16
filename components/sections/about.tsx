"use client";

import { useRef, type FC } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { AboutBio } from "@/components/about/about-bio";
import { AboutStatCard } from "@/components/about/about-stat-card";
import { SkillsMarquee } from "@/components/about/skills-marquee";
import { STATS } from "@/constants/hero-constants";

export const About: FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const auroraY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const auroraOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.2, 0.55, 0.2]
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="c-space section-spacing relative overflow-hidden"
    >
      <motion.div
        aria-hidden
        style={{ y: auroraY, opacity: auroraOpacity }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/4 top-1/3 h-72 w-72 rounded-full bg-royal/25 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-coral/15 blur-[140px]" />
      </motion.div>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 lg:sticky lg:top-28"
        >
          <p className="text-eyebrow mb-4">— About</p>
          <h2 className="text-4xl font-bold leading-[1.06] tracking-tight text-white md:text-6xl">
            Curious about AI,{" "}
            <span className="text-gradient">learning by building.</span>
          </h2>
        </motion.div>

        <AboutBio />
      </div>

      <div className="mt-20 grid grid-cols-2 divide-y divide-white/10 border-t border-white/10 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
        {STATS.map((stat, index) => (
          <AboutStatCard key={stat.label} {...stat} index={index} />
        ))}
      </div>

      <SkillsMarquee />
    </section>
  );
};
