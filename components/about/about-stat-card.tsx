"use client";

import { useRef, type FC } from "react";
import { motion, useInView } from "motion/react";
import { fadeInUp } from "@/animations/scroll-animations";
import { type Stat } from "@/types/portfolio-types";

export const AboutStatCard: FC<Stat & { index: number }> = ({
  value,
  label,
  index,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="group px-5 py-6 transition-colors md:px-8"
    >
      <p className="text-3xl font-extrabold tracking-tight text-white transition-colors group-hover:text-gradient sm:text-4xl md:text-5xl">
        {value}
      </p>
      <p className="mt-2 text-xs text-neutral-300/80 md:text-sm">{label}</p>
    </motion.div>
  );
};
