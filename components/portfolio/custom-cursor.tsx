"use client";

import { useEffect, useState, type FC } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export const CustomCursor: FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.35 });
  const ringY = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.35 });

  const haloX = useSpring(rawX, { stiffness: 140, damping: 24, mass: 0.7 });
  const haloY = useSpring(rawY, { stiffness: 140, damping: 24, mass: 0.7 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    const sync = () => setEnabled(finePointer.matches);
    sync();
    finePointer.addEventListener("change", sync);
    return () => finePointer.removeEventListener("change", sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: MouseEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      setHovering(Boolean(target?.closest("a, button, [role='button']")));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        style={{
          x: haloX,
          y: haloY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? (hovering ? 0.35 : 0.18) : 0,
          scale: hovering ? 1.5 : 1,
        }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none fixed left-0 top-0 z-[88] h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(122,87,219,0.45)_0%,rgba(234,72,132,0.18)_45%,transparent_70%)] blur-md"
      />

      <motion.div
        aria-hidden
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 1.5 : 1,
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none fixed left-0 top-0 z-[90] h-8 w-8 rounded-full border border-white/45 bg-white/[0.03] backdrop-blur-[1px]"
      />

      <motion.div
        aria-hidden
        style={{
          x: rawX,
          y: rawY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 0.75 : 1,
        }}
        transition={{ duration: 0.1 }}
        className="pointer-events-none fixed left-0 top-0 z-[91] h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.95)]"
      />
    </>
  );
};
