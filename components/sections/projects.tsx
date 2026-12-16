"use client";

import { useEffect, useRef, useState, type FC, type PointerEvent } from "react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { ProjectDetails } from "@/components/portfolio/project-details";
import { ProjectPreview } from "@/components/projects/project-preview";
import { MY_PROJECTS } from "@/constants/portfolio-constants";
import { formatCounter, padIndex } from "@/helpers/format-helpers";
import { useDeferred3D } from "@/hooks/use-deferred-3d";
import {
  addPlanetDragYaw,
  resetPlanetDragYaw,
  setPlanetWorkState,
} from "@/lib/planet-orbit-state";
import { type Project } from "@/types/portfolio-types";

export const Projects: FC = () => {
  const trackRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inWork, setInWork] = useState(false);
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const has3D = useDeferred3D(0);

  const dragStartRef = useRef<{ x: number; moved: boolean } | null>(null);
  const total = MY_PROJECTS.length;
  const current = MY_PROJECTS[activeIndex];

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Track when #work is active so the 3D planet locks onto the active card
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInWork(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Advance slide smoothly as user scrolls through the #work track
  useEffect(() => {
    return scrollYProgress.on("change", (value) => {
      if (!inWork) return;
      const clamped = Math.min(total - 1, Math.max(0, Math.floor(value * total)));
      setActiveIndex(clamped);
    });
  }, [inWork, scrollYProgress, total]);

  useEffect(() => {
    setPlanetWorkState(inWork, activeIndex);
  }, [inWork, activeIndex]);

  const selectIndex = (next: number) => {
    resetPlanetDragYaw();
    setActiveIndex((next + total) % total);
  };

  const handleOrbitPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: event.clientX, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleOrbitPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = event.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 4) dragStartRef.current.moved = true;
    addPlanetDragYaw(dx * 0.005);
    dragStartRef.current.x = event.clientX;
  };

  const handleOrbitPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const wasClick = !dragStartRef.current.moved;
    dragStartRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    resetPlanetDragYaw();
    if (wasClick) setModalProject(current);
  };

  return (
    <section
      ref={trackRef}
      id="work"
      className="relative lg:h-[320vh]"
    >
      <div className="c-space flex flex-col justify-between py-20 lg:sticky lg:top-0 lg:h-screen lg:py-24">
        <div className="my-auto grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="glass gradient-border relative z-10 p-7 md:p-9 lg:col-span-5">
            <p className="text-eyebrow mb-3">— Projects · {padIndex(total)}</p>
            <h2 className="text-2xl font-bold leading-tight text-white md:text-4xl">
              Projects &amp;{" "}
              <span className="text-gradient">learning work.</span>
            </h2>

            <div className="mt-6 border-t border-white/10 pt-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                    {formatCounter(activeIndex, total)} · {current.category}
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-white md:text-3xl">
                    {current.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-300 md:text-base">
                    {current.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {current.tags.map((tag) => (
                      <span
                        key={tag.id}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-neutral-300"
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => selectIndex(activeIndex - 1)}
                  aria-label="Previous project"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-white/35 hover:bg-white/[0.1]"
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={() => setModalProject(current)}
                  className="btn-primary !py-2.5 !px-5 !text-sm"
                >
                  <span>Case study</span>
                  <span aria-hidden>→</span>
                </button>

                <button
                  type="button"
                  onClick={() => selectIndex(activeIndex + 1)}
                  aria-label="Next project"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-white/35 hover:bg-white/[0.1]"
                >
                  →
                </button>

                <span
                  aria-hidden
                  className="ml-auto hidden text-4xl font-black text-white/10 sm:inline"
                >
                  {padIndex(activeIndex + 1)}
                </span>
              </div>
            </div>
          </div>

          {has3D ? (
            <div
              role="region"
              aria-label="Interactive 3D project orbit"
              onPointerDown={handleOrbitPointerDown}
              onPointerMove={handleOrbitPointerMove}
              onPointerUp={handleOrbitPointerUp}
              onPointerCancel={handleOrbitPointerUp}
              className="relative hidden h-[480px] cursor-grab select-none items-end justify-center active:cursor-grabbing lg:col-span-7 lg:flex"
            >
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setModalProject(current);
                }}
                onPointerDown={(event) => event.stopPropagation()}
                aria-label={`Open ${current.title} details`}
                className="absolute right-4 top-1/2 -translate-y-1/2 flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-royal to-lavender text-[11px] font-bold uppercase tracking-wider text-white shadow-xl shadow-royal/40 transition-transform duration-200 hover:scale-110"
              >
                Open ↗
              </button>
              <div className="pointer-events-none mb-2 flex items-center gap-3 rounded-full border border-white/10 bg-[#07091c]/75 px-4 py-1.5 text-[10px] uppercase tracking-[0.35em] text-neutral-300 backdrop-blur-md">
                <span>Drag to turn the orbit</span>
              </div>
            </div>
          ) : (
            <ProjectPreview
              project={current}
              index={activeIndex}
              total={total}
              showPreview
              onOpen={() => setModalProject(current)}
            />
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-[#07091c]/90 p-1.5 backdrop-blur-2xl lg:mx-auto">
          {MY_PROJECTS.map((project, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => selectIndex(index)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs transition-all ${
                  active
                    ? "border border-royal/60 bg-royal/30 font-semibold text-white shadow-lg shadow-royal/20"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <span className="mr-1.5 text-neutral-400">
                  {padIndex(index + 1)}
                </span>
                <span>{project.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {modalProject && (
        <ProjectDetails
          {...modalProject}
          closeModal={() => setModalProject(null)}
        />
      )}
    </section>
  );
};
