"use client";

import Image from "next/image";
import { useEffect, useRef, type FC } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useDeferredLayers } from "@/hooks/use-deferred-3d";

const LAYER_SIZES = "100vw";

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
  decay: number;
}

export const FixedSpaceBackground: FC = () => {
  const withLayers = useDeferredLayers();
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 24,
  });

  // Continuously zoom into the cosmic landscape as the user scrolls down
  const worldScale = useTransform(smoothScroll, [0, 1], [1.05, 1.42]);
  const worldY = useTransform(smoothScroll, [0, 1], ["0%", "-6%"]);
  const mountain3Y = useTransform(smoothScroll, [0, 1], ["0%", "14%"]);
  const planetsX = useTransform(smoothScroll, [0, 1], ["0%", "-8%"]);
  const mountain2Y = useTransform(smoothScroll, [0, 1], ["0%", "8%"]);
  const scrimOpacity = useTransform(
    smoothScroll,
    [0, 0.2, 0.85, 1],
    [0.25, 0.45, 0.5, 0.6]
  );

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 70, damping: 20 });
  const mouseY = useSpring(rawMouseY, { stiffness: 70, damping: 20 });

  const skyX = useTransform(mouseX, [-1, 1], [10, -10]);
  const skyY = useTransform(mouseY, [-1, 1], [7, -7]);
  const m3X = useTransform(mouseX, [-1, 1], [18, -18]);
  const plX = useTransform(mouseX, [-1, 1], [-28, 28]);
  const plY = useTransform(mouseY, [-1, 1], [18, -18]);
  const m2X = useTransform(mouseX, [-1, 1], [26, -26]);
  const m1X = useTransform(mouseX, [-1, 1], [36, -36]);
  const m1Y = useTransform(mouseY, [-1, 1], [14, -14]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (event: MouseEvent) => {
      rawMouseX.set((event.clientX / window.innerWidth) * 2 - 1);
      rawMouseY.set((event.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [prefersReducedMotion, rawMouseX, rawMouseY]);

  // Diagonal white shooting-star streaks triggered on scroll transitions
  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const stars: ShootingStar[] = [];
    let rafId: number | null = null;
    let lastScrollY = window.scrollY;
    let lastBurst = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          stars.splice(i, 1);
          continue;
        }

        const norm = Math.hypot(s.vx, s.vy) || 1;
        const tailX = s.x - (s.vx / norm) * s.length;
        const tailY = s.y - (s.vy / norm) * s.length;

        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(1, `rgba(255,255,255,${s.alpha.toFixed(3)})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }

      if (stars.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const spawnBurst = (count: number) => {
      for (let i = 0; i < count; i++) {
        const speed = 9 + Math.random() * 10;
        const angle = Math.PI * 0.62 + (Math.random() - 0.5) * 0.14;
        stars.push({
          x: Math.random() * window.innerWidth * 1.15,
          y: Math.random() * window.innerHeight * 0.55,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          length: 45 + Math.random() * 80,
          alpha: 0.45 + Math.random() * 0.4,
          decay: 0.022 + Math.random() * 0.018,
        });
      }
      if (stars.length > 48) {
        stars.splice(0, stars.length - 48);
      }
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      const current = window.scrollY;
      const delta = Math.abs(current - lastScrollY);
      lastScrollY = current;
      const now = performance.now();
      if (delta > 16 && now - lastBurst > 90) {
        lastBurst = now;
        spawnBurst(Math.min(4, Math.ceil(delta / 45)));
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-primary"
    >
      <motion.div
        style={{ scale: worldScale, y: worldY }}
        className="relative h-full w-full will-change-transform"
      >
        <motion.div
          className="absolute inset-0 -z-50 scale-[1.06]"
          style={{ x: skyX, y: skyY }}
        >
          <Image
            src="/assets/sky.webp"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes={LAYER_SIZES}
            className="object-cover object-bottom"
          />
        </motion.div>

        {!withLayers && (
          <div className="absolute inset-0 -z-40 bg-gradient-to-b from-transparent via-primary/30 to-primary" />
        )}

        {withLayers && (
          <>
            <motion.div
              className="absolute inset-0 -z-40 scale-[1.07]"
              style={{ y: mountain3Y, x: m3X }}
            >
              <Image
                src="/assets/mountain-3.webp"
                alt=""
                fill
                sizes={LAYER_SIZES}
                className="object-cover object-bottom"
              />
            </motion.div>

            <motion.div
              className="absolute inset-0 -z-30 scale-[1.08]"
              style={{ x: planetsX, translateX: plX, y: plY }}
            >
              <Image
                src="/assets/planets.webp"
                alt=""
                fill
                sizes={LAYER_SIZES}
                className="object-cover object-bottom"
              />
            </motion.div>

            <motion.div
              className="absolute inset-0 -z-20 scale-[1.07]"
              style={{ y: mountain2Y, x: m2X }}
            >
              <Image
                src="/assets/mountain-2.webp"
                alt=""
                fill
                sizes={LAYER_SIZES}
                className="object-cover object-bottom"
              />
            </motion.div>

            <motion.div
              className="absolute inset-0 -z-10 scale-[1.08]"
              style={{ x: m1X, y: m1Y }}
            >
              <Image
                src="/assets/mountain-1.webp"
                alt=""
                fill
                sizes={LAYER_SIZES}
                className="object-cover object-bottom"
              />
            </motion.div>
          </>
        )}
      </motion.div>

      <canvas ref={canvasRef} className="absolute inset-0 z-10" />

      <motion.div
        style={{ opacity: scrimOpacity }}
        className="absolute inset-0 z-20 bg-primary"
      />
    </div>
  );
};
