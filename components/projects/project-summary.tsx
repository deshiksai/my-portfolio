"use client";

import { type FC } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { formatCounter } from "@/helpers/format-helpers";
import { type ProjectSummaryProps } from "@/types/project-types";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.4 },
  transition: { duration: 0.6, delay },
});

export const ProjectSummary: FC<ProjectSummaryProps> = ({
  project,
  index,
  total,
  onOpen,
}) => (
  <div className="order-2 lg:order-1 lg:col-span-5">
    <motion.p
      {...reveal()}
      transition={{ duration: 0.5 }}
      className="text-[10px] uppercase tracking-[0.4em] text-neutral-400"
    >
      {formatCounter(index, total)} · {project.category}
    </motion.p>

    <motion.h3
      {...reveal()}
      className="mt-3 text-4xl font-bold leading-[1.05] text-white md:text-6xl"
    >
      {project.title}
    </motion.h3>

    <motion.p
      {...reveal(0.1)}
      className="mt-5 max-w-xl leading-relaxed text-neutral-400"
    >
      {project.description}
    </motion.p>

    {project.image && (
      <motion.div
        {...reveal(0.15)}
        className="mt-5 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-2 pr-4"
      >
        <div className="relative h-12 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-midnight">
          <Image
            src={project.image}
            alt={`${project.title} preview thumbnail`}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
        <span className="text-xs text-neutral-400">
          Visual overview available
        </span>
      </motion.div>
    )}

    <motion.div {...reveal(0.2)} className="mt-6 flex flex-wrap gap-2">
      {project.tags.map((tag) => (
        <span
          key={tag.id}
          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-neutral-300"
        >
          {tag.name}
        </span>
      ))}
    </motion.div>

    <motion.div {...reveal(0.3)} className="mt-7 flex flex-wrap gap-3">
      {project.href && (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          <span>Visit Live</span>
          <span aria-hidden>↗</span>
        </a>
      )}
      <button
        type="button"
        onClick={onOpen}
        className={project.href ? "btn-ghost" : "btn-primary"}
      >
        <span>Case study</span>
        {!project.href && <span aria-hidden>→</span>}
      </button>
    </motion.div>
  </div>
);
