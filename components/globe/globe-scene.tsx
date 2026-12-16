"use client";

import { useEffect, useRef, type FC } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  type Group,
  type PerspectiveCamera,
  type ShaderMaterial,
} from "three";
import {
  GLOBE,
  GLOBE_OUTER_RADIUS,
  SECTION_KEYS,
} from "@/constants/globe-constants";
import { clamp01, damp, type Damped } from "@/helpers/math-helpers";
import { useGlobePath } from "@/hooks/use-globe-path";
import { useGlobePostprocessing } from "@/hooks/use-globe-postprocessing";
import { useNormalizedPointer } from "@/hooks/use-normalized-pointer";
import { ORBIT_SLOTS, planetOrbitState } from "@/lib/planet-orbit-state";
import { type GlobeKey, type GlobeSceneProps } from "@/types/globe-types";
import { GlobeMeshes } from "./globe-meshes";

export const GlobeScene: FC<GlobeSceneProps> = ({ paused, compact }) => {
  const dormant = useRef(false);
  const idleFrames = useRef(0);

  useGlobePostprocessing(dormant);

  const globe = useRef<Group>(null);
  const orbitRing = useRef<Group>(null);
  const planetMaterial = useRef<ShaderMaterial>(null);
  const pointer = useNormalizedPointer();
  const elapsed = useRef(0);
  const intro = useRef(0);
  const tilt = useRef({ x: 0, y: 0 });
  const idleSpin = useRef(0);
  const ringFreeSpin = useRef(0);
  const ringYaw = useRef<Damped>({ value: 0, velocity: 0 });
  const scrollSpin = useRef<Damped>({ value: 0, velocity: 0 });

  const travel = useRef<Record<keyof GlobeKey, Damped>>({
    x: { value: SECTION_KEYS[0].x, velocity: 0 },
    y: { value: SECTION_KEYS[0].y, velocity: 0 },
    scale: { value: SECTION_KEYS[0].scale, velocity: 0 },
    presence: { value: SECTION_KEYS[0].presence, velocity: 0 },
  });

  const snap = useRef(true);
  const pathTarget = useGlobePath(snap);

  const viewport = useThree((state) => state.viewport);
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);

  const scrollY = useRef(0);
  useEffect(() => {
    const sync = () => {
      scrollY.current = window.scrollY;
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);

  useFrame((_, delta) => {
    const step = Math.min(delta, 1 / 30);
    if (!paused) elapsed.current += step;

    intro.current = Math.min(1, intro.current + step / GLOBE.introDuration);
    const eased = 1 - Math.pow(1 - intro.current, 3);

    if (planetMaterial.current) {
      planetMaterial.current.uniforms.u_time.value = elapsed.current;
    }

    const sampled = pathTarget.current;
    const path = compact
      ? {
          x: sampled.x,
          y: sampled.y + GLOBE.compactDrop,
          scale: sampled.scale * GLOBE.compactScale,
          presence: sampled.presence,
        }
      : sampled;

    if (snap.current) {
      snap.current = false;
      for (const channel of ["x", "y", "scale", "presence"] as const) {
        travel.current[channel].value = path[channel];
        travel.current[channel].velocity = 0;
      }
    } else {
      const stiffness = GLOBE.travelStiffness;
      damp(travel.current.x, path.x, stiffness, step);
      damp(travel.current.y, path.y, stiffness, step);
      damp(travel.current.scale, path.scale, stiffness, step);
      damp(travel.current.presence, path.presence, stiffness, step);
    }

    const offsetX = travel.current.x.value;
    const offsetY = travel.current.y.value;
    const presence = clamp01(travel.current.presence.value);

    const fit =
      (Math.min(viewport.width, viewport.height) *
        GLOBE.fitFraction *
        Math.max(0.05, travel.current.scale.value) *
        presence) /
      GLOBE_OUTER_RADIUS;

    const lens = camera as PerspectiveCamera;
    if (lens.isPerspectiveCamera) {
      lens.setViewOffset(
        size.width,
        size.height,
        -offsetX * size.width,
        offsetY * size.height,
        size.width,
        size.height
      );
      lens.updateProjectionMatrix();
    }

    if (!globe.current) return;

    const targetX = paused ? 0 : -pointer.current.y * GLOBE.pointerTiltX;
    const targetY = paused ? 0 : pointer.current.x * GLOBE.pointerTiltY;
    tilt.current.x += (targetX - tilt.current.x) * Math.min(1, step * 3);
    tilt.current.y += (targetY - tilt.current.y) * Math.min(1, step * 3);

    if (!paused) {
      idleSpin.current += step * GLOBE.idleSpin;
      damp(
        scrollSpin.current,
        scrollY.current * GLOBE.scrollYaw,
        GLOBE.yawStiffness,
        step
      );

      if (!planetOrbitState.inWork) {
        ringFreeSpin.current += step * 0.16;
      }
    }

    const globeRotY = idleSpin.current + scrollSpin.current.value + tilt.current.y;
    globe.current.rotation.x = GLOBE.baseTilt + tilt.current.x;
    globe.current.rotation.y = globeRotY;
    globe.current.scale.setScalar(fit * (0.6 + 0.4 * eased));
    globe.current.position.set(0, 0, 0);

    if (orbitRing.current) {
      const targetRingYaw = planetOrbitState.inWork
        ? -globeRotY -
          (planetOrbitState.activeIndex / ORBIT_SLOTS) * Math.PI * 2 +
          planetOrbitState.dragYaw
        : ringFreeSpin.current;
      damp(ringYaw.current, targetRingYaw, 6, step);
      orbitRing.current.rotation.y = ringYaw.current.value;
      orbitRing.current.rotation.x = planetOrbitState.inWork
        ? 0.04 - tilt.current.x * 0.45
        : 0.14;
      orbitRing.current.rotation.z = planetOrbitState.inWork ? 0 : -0.08;
    }

    const showing = presence > 0.005;
    globe.current.visible = showing;
    idleFrames.current = showing ? 0 : idleFrames.current + 1;
    dormant.current = idleFrames.current > 2;
  });

  return (
    <group ref={globe}>
      <GlobeMeshes planetMaterial={planetMaterial} orbitRing={orbitRing} />
    </group>
  );
};
