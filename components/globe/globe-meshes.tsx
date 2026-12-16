import { Suspense, useEffect, useMemo, useRef, type RefObject } from "react";
import { useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  BackSide,
  CanvasTexture,
  Color,
  DoubleSide,
  RepeatWrapping,
  type Group,
  type Mesh,
  type ShaderMaterial,
} from "three";
import { MY_PROJECTS } from "@/constants/projects-constants";
import { SKILL_CHIPS } from "@/constants/skills-constants";
import { createCurvedCardGeometry } from "@/helpers/hero-planet-helpers";
import { ORBIT_SLOTS, planetOrbitState } from "@/lib/planet-orbit-state";

interface GlobeMeshesProps {
  planetMaterial: RefObject<ShaderMaterial | null>;
  orbitRing: RefObject<Group | null>;
}

const PLANET_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PLANET_FRAGMENT = /* glsl */ `
  uniform float u_time;
  uniform vec3 u_core;
  uniform vec3 u_deepBlue;
  uniform vec3 u_violet;
  uniform vec3 u_pink;
  uniform vec3 u_aqua;

  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.02 + vec3(0.35, -0.25, 0.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewDir);
    float ndotv = clamp(dot(n, v), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.3);

    vec3 p = normalize(vLocalPos) * 2.2 + vec3(u_time * 0.04, -u_time * 0.025, 0.0);
    float n1 = fbm(p);
    float n2 = fbm(p * 1.7 + vec3(n1 * 1.3));

    vec3 surface = mix(u_core, u_deepBlue, smoothstep(0.22, 0.68, n1));
    surface = mix(surface, u_violet, smoothstep(0.36, 0.78, n2) * 0.92);
    surface = mix(surface, u_pink, pow(n2, 2.1) * 0.42);

    // Top-left cosmic lighting matching the deep obsidian shadow on lower-right
    vec3 lightDir = normalize(vec3(-0.35, 0.85, 0.25));
    float light = smoothstep(-0.28, 0.82, dot(n, lightDir));
    surface *= (0.08 + 0.98 * light);

    // Iridescent cyan-lavender-pink rim along the upper hemisphere
    float topMask = smoothstep(-0.3, 0.9, n.y * 0.7 - n.x * 0.2 + 0.35);
    vec3 rimColor = mix(u_violet, u_aqua, smoothstep(0.25, 0.85, n.y * 0.6 + 0.45));
    rimColor = mix(rimColor, u_pink, fresnel * 0.35 * (1.0 - topMask));
    vec3 glow = rimColor * fresnel * (0.75 + 0.95 * topMask);

    gl_FragColor = vec4(surface + glow, 1.0);
  }
`;

const HALO_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const HALO_FRAGMENT = /* glsl */ `
  uniform vec3 u_glowTop;
  uniform vec3 u_glowRim;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float intensity = pow(0.68 - dot(vNormal, vViewDir), 3.0);
    vec3 col = mix(u_glowRim, u_glowTop, clamp(vNormal.y * 0.5 + 0.5, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(intensity, 0.0, 0.75));
  }
`;

const PLANET_RADIUS = 1.45;
const CARD_ORBIT_RADIUS = 2.75;

const createSkillBandTexture = (): CanvasTexture | null => {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "600 30px system-ui, -apple-system, sans-serif";
  ctx.fillStyle = "rgba(235, 232, 255, 0.72)";
  ctx.textBaseline = "middle";

  const text = `${SKILL_CHIPS.join("  ·  ")}  ·  `;
  let cursorX = 0;
  while (cursorX < canvas.width) {
    ctx.fillText(text, cursorX, canvas.height / 2);
    cursorX += ctx.measureText(text).width;
  }

  const texture = new CanvasTexture(canvas);
  texture.wrapS = RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
};

const OrbitCards = () => {
  const imagePaths = useMemo(
    () => MY_PROJECTS.map((project) => project.image).filter(Boolean),
    []
  );
  const textures = useTexture(imagePaths);
  const cardRefs = useRef<(Mesh | null)[]>([]);

  const cardGeometry = useMemo(
    () => createCurvedCardGeometry(2.6, 1.36, CARD_ORBIT_RADIUS, 18),
    []
  );
  useEffect(() => () => cardGeometry.dispose(), [cardGeometry]);

  const slots = useMemo(
    () =>
      Array.from({ length: ORBIT_SLOTS }, (_, index) => {
        const angle = (index / ORBIT_SLOTS) * Math.PI * 2;
        const texture = textures[index % textures.length];
        return { index, angle, texture };
      }),
    [textures]
  );

  useFrame(() => {
    for (let i = 0; i < ORBIT_SLOTS; i++) {
      const mesh = cardRefs.current[i];
      if (!mesh) continue;
      const isActive =
        planetOrbitState.inWork &&
        i % textures.length === planetOrbitState.activeIndex;
      const targetScale = isActive ? 1.16 : planetOrbitState.inWork ? 0.85 : 0.74;
      const next = mesh.scale.x + (targetScale - mesh.scale.x) * 0.12;
      mesh.scale.setScalar(next);
    }
  });

  return (
    <>
      {slots.map(({ index, angle, texture }) => (
        <mesh
          key={index}
          ref={(node) => {
            cardRefs.current[index] = node;
          }}
          geometry={cardGeometry}
          position={[
            Math.sin(angle) * CARD_ORBIT_RADIUS,
            0,
            Math.cos(angle) * CARD_ORBIT_RADIUS,
          ]}
          rotation={[0, angle, 0]}
          renderOrder={3}
        >
          <meshBasicMaterial
            map={texture}
            side={DoubleSide}
            transparent
            opacity={0.96}
          />
        </mesh>
      ))}
    </>
  );
};

export const GlobeMeshes = ({
  planetMaterial,
  orbitRing,
}: GlobeMeshesProps) => {
  const skillBandRef = useRef<Mesh | null>(null);
  const skillTexture = useMemo(() => createSkillBandTexture(), []);
  useEffect(() => () => skillTexture?.dispose(), [skillTexture]);

  useFrame((_, delta) => {
    if (skillBandRef.current) {
      skillBandRef.current.rotation.y += Math.min(delta, 1 / 30) * 0.14;
    }
  });

  const planetUniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_core: { value: new Color("#040414") },
      u_deepBlue: { value: new Color("#26227d") },
      u_violet: { value: new Color("#987af4") },
      u_pink: { value: new Color("#ea5c98") },
      u_aqua: { value: new Color("#6df0eb") },
    }),
    []
  );

  const haloUniforms = useMemo(
    () => ({
      u_glowTop: { value: new Color("#8ef2ea") },
      u_glowRim: { value: new Color("#a886f8") },
    }),
    []
  );

  return (
    <>
      <mesh renderOrder={0}>
        <sphereGeometry args={[PLANET_RADIUS, 64, 64]} />
        <shaderMaterial
          ref={planetMaterial}
          vertexShader={PLANET_VERTEX}
          fragmentShader={PLANET_FRAGMENT}
          uniforms={planetUniforms}
        />
      </mesh>

      <mesh scale={1.16} renderOrder={-1}>
        <sphereGeometry args={[PLANET_RADIUS, 48, 48]} />
        <shaderMaterial
          vertexShader={HALO_VERTEX}
          fragmentShader={HALO_FRAGMENT}
          uniforms={haloUniforms}
          transparent
          blending={AdditiveBlending}
          side={BackSide}
          depthWrite={false}
        />
      </mesh>

      {skillTexture && (
        <mesh
          ref={(node) => {
            skillBandRef.current = node;
          }}
          rotation={[0.18, 0, -0.1]}
          renderOrder={2}
        >
          <cylinderGeometry args={[1.82, 1.82, 0.24, 96, 1, true]} />
          <meshBasicMaterial
            map={skillTexture}
            transparent
            opacity={0.48}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}

      <group ref={orbitRing} rotation={[0.14, 0, -0.08]}>
        <Suspense fallback={null}>
          <OrbitCards />
        </Suspense>
      </group>
    </>
  );
};
