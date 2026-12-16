"use client";

import { type FC } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { type ProjectDetailsProps } from "@/types/portfolio-types";

export const ProjectDetails: FC<ProjectDetailsProps> = ({
  title,
  category,
  description,
  subDescription,
  image,
  tags,
  href,
  accent,
  closeModal,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center w-full h-full overflow-y-auto p-4 backdrop-blur-md bg-black/60"
      onClick={closeModal}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl glass-strong"
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <button
          onClick={closeModal}
          aria-label="Close"
          className="absolute z-10 p-2 rounded-full top-4 right-4 bg-black/50 hover:bg-black/70 border border-white/15 backdrop-blur-md transition-colors"
        >
          <img src="/assets/close.svg" className="w-5 h-5" alt="" />
        </button>
        <div className="relative h-56 md:h-72 bg-midnight overflow-hidden rounded-t-3xl border-b border-white/10">
          <div className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-30`} />
          {image ? (
            <Image
              src={image}
              alt={`${title} visual diagram`}
              fill
              sizes="(min-width: 768px) 672px, 100vw"
              className="object-contain p-2"
            />
          ) : (
            <div className="relative h-full w-full flex items-center justify-center">
              <span className="text-7xl md:text-8xl font-black text-white/10">
                {title.slice(0, 1)}
              </span>
            </div>
          )}
        </div>
        <div className="p-6 md:p-8">
          <p className="mb-2 text-[10px] uppercase tracking-[0.35em] text-neutral-400">
            {category}
          </p>
          <h5 className="mb-2 text-2xl md:text-3xl font-bold text-white">
            {title}
          </h5>
          <p className="mb-5 text-neutral-400">{description}</p>
          <ul className="space-y-3 mb-6">
            {subDescription.map((subDesc, index) => (
              <li
                key={index}
                className="flex gap-3 text-sm text-neutral-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-coral to-lavender flex-shrink-0" />
                <span>{subDesc}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag.id}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-neutral-300"
                >
                  {tag.name}
                </span>
              ))}
            </div>
            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !py-2 !px-4 !text-sm"
              >
                <span>Visit Live</span>
                <span aria-hidden>↗</span>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
