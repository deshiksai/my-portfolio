"use client";

import { useEffect, useRef, type FC } from "react";
import { useReducedMotion } from "motion/react";

interface InteractiveNameProps {
  text: string;
  className?: string;
}

const RADIUS = 150;

export const InteractiveName: FC<InteractiveNameProps> = ({
  text,
  className = "",
}) => {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLHeadingElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let rafId: number | null = null;

    const updateLetters = () => {
      rafId = null;
      const { x, y, active } = pointerRef.current;

      for (const el of letterRefs.current) {
        if (!el) continue;
        if (!active) {
          el.style.transform = "translate3d(0, 0, 0) rotate(0deg) scale(1)";
          el.style.filter = "none";
          continue;
        }

        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - x;
        const dy = cy - y;
        const dist = Math.hypot(dx, dy);

        if (dist < RADIUS && dist > 0.01) {
          const force = 1 - dist / RADIUS;
          const pushX = (dx / dist) * force * 16;
          const pushY = (dy / dist) * force * 18 - force * 8;
          const tilt = (dx / RADIUS) * force * 14;
          const scale = 1 + force * 0.12;
          el.style.transform = `translate3d(${pushX.toFixed(1)}px, ${pushY.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
          el.style.filter = `drop-shadow(0 0 ${Math.round(force * 18)}px rgba(122, 87, 219, 0.7))`;
        } else {
          el.style.transform = "translate3d(0, 0, 0) rotate(0deg) scale(1)";
          el.style.filter = "none";
        }
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateLetters);
      }
    };

    const onMove = (event: MouseEvent) => {
      pointerRef.current = { x: event.clientX, y: event.clientY, active: true };
      schedule();
    };

    const onLeave = () => {
      pointerRef.current.active = false;
      schedule();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const words = text.split(" ");
  let runningIndex = 0;

  return (
    <h1 ref={containerRef} className={className} aria-label={text}>
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap">
          {Array.from(word).map((char) => {
            const idx = runningIndex++;
            return (
              <span
                key={idx}
                ref={(node) => {
                  letterRefs.current[idx] = node;
                }}
                aria-hidden="true"
                className="inline-block transition-transform duration-150 ease-out will-change-transform"
              >
                {char}
              </span>
            );
          })}
          {wordIdx < words.length - 1 && (
            <span aria-hidden="true" className="inline-block">
              &nbsp;
            </span>
          )}
        </span>
      ))}
    </h1>
  );
};
