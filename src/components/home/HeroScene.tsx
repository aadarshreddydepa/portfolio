"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  type Points,
  ShaderMaterial,
} from "three";

/**
 * The hero's only real-3D layer: a planet horizon and star field drawn as two
 * point clouds (two draw calls, no textures, no lights, no post-processing).
 *
 * Quality adapts to the machine: it starts at a tier guessed from the device,
 * measures the real frame rate, then steps down — or switches itself off and
 * leaves the CSS backdrop — if the GPU cannot hold it. Rendering stops
 * entirely while the hero is scrolled out of view.
 */

type Tier = "high" | "low" | "off";

const PLANET_RADIUS = 6;
const PLANET_Y = -7.9;
const TIERS = {
  high: { planet: 7000, stars: 500, maxDpr: 1.5 },
  low: { planet: 3000, stars: 220, maxDpr: 1 },
} as const;

const planetVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPx;
  attribute float aRnd;
  varying float vFacing;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec3 n = normalize(normalMatrix * normalize(position));
    vFacing = dot(n, normalize(-mv.xyz));
    float twinkle = 0.75 + 0.25 * sin(uTime * 1.5 + aRnd * 40.0);
    gl_PointSize = uPx * (0.6 + aRnd) * twinkle * (6.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const planetFragment = /* glsl */ `
  varying float vFacing;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = dot(c, c);
    if (d > 0.25) discard;
    float limb = 1.0 - clamp(vFacing, 0.0, 1.0); // 1 at the horizon edge
    vec3 col = mix(vec3(0.35, 0.55, 1.0), vec3(1.0, 0.55, 0.2), pow(limb, 2.0));
    float a = smoothstep(-0.15, 0.15, vFacing)
            * (0.22 + 0.78 * pow(limb, 1.5))
            * smoothstep(0.25, 0.0, d);
    gl_FragColor = vec4(col, a);
  }
`;

const starVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPx;
  attribute float aRnd;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vAlpha = 0.35 + 0.65 * abs(sin(uTime * (0.3 + aRnd) + aRnd * 30.0));
    gl_PointSize = uPx * (0.5 + aRnd) * (5.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const starFragment = /* glsl */ `
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = dot(c, c);
    if (d > 0.25) discard;
    gl_FragColor = vec4(vec3(1.0), vAlpha * smoothstep(0.25, 0.0, d));
  }
`;

// Only the cap of the sphere that can ever be on screen gets points.
function placeOnPlanet(out: Float32Array, i: number) {
  const cos = 0.55 + Math.random() * 0.45;
  const sin = Math.sqrt(1 - cos * cos);
  const phi = Math.random() * Math.PI * 2;
  out[i] = PLANET_RADIUS * sin * Math.cos(phi);
  out[i + 1] = PLANET_RADIUS * cos;
  out[i + 2] = PLANET_RADIUS * sin * Math.sin(phi);
}

function placeStar(out: Float32Array, i: number) {
  out[i] = (Math.random() - 0.5) * 18;
  out[i + 1] = Math.random() * 6.5 - 1.2;
  out[i + 2] = -1 - Math.random() * 7;
}

function makeCloud(
  count: number,
  place: (out: Float32Array, i: number) => void,
  vertexShader: string,
  fragmentShader: string,
) {
  const positions = new Float32Array(count * 3);
  const rnd = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    place(positions, i * 3);
    rnd[i] = Math.random();
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("aRnd", new BufferAttribute(rnd, 1));
  const material = new ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPx: { value: 2 } },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: AdditiveBlending,
  });
  return { geometry, material };
}

function Scene({ tier }: { tier: "high" | "low" }) {
  const planetRef = useRef<Points>(null);
  const starsRef = useRef<Points>(null);
  const mouse = useRef({ x: 0, y: 0 });

  const planet = useMemo(
    () =>
      makeCloud(TIERS.high.planet, placeOnPlanet, planetVertex, planetFragment),
    [],
  );
  const stars = useMemo(
    () => makeCloud(TIERS.high.stars, placeStar, starVertex, starFragment),
    [],
  );

  // Lower tiers simply draw fewer of the same (randomly ordered) points.
  useEffect(() => {
    planet.geometry.setDrawRange(0, TIERS[tier].planet);
    stars.geometry.setDrawRange(0, TIERS[tier].stars);
  }, [tier, planet, stars]);

  useEffect(
    () => () => {
      planet.geometry.dispose();
      planet.material.dispose();
      stars.geometry.dispose();
      stars.material.dispose();
    },
    [planet, stars],
  );

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const px = (state.size.height / 900) * state.viewport.dpr;
    const planetPoints = planetRef.current;
    const starPoints = starsRef.current;
    if (!planetPoints || !starPoints) return;
    const planetUniforms = (planetPoints.material as ShaderMaterial).uniforms;
    const starUniforms = (starPoints.material as ShaderMaterial).uniforms;
    planetUniforms.uTime.value = t;
    planetUniforms.uPx.value = 2.4 * px;
    starUniforms.uTime.value = t;
    starUniforms.uPx.value = 2.2 * px;
    // Scrolling flies the camera forward over the rising horizon.
    const fly = Math.min(window.scrollY / window.innerHeight, 1);
    planetPoints.rotation.y += delta * (0.035 + fly * 0.12);
    planetPoints.position.y = PLANET_Y + fly * 2.4;

    // Camera drifts gently towards the cursor for parallax.
    const cam = state.camera;
    cam.position.x += (mouse.current.x * 0.4 - cam.position.x) * 0.04;
    cam.position.y += (-mouse.current.y * 0.2 - cam.position.y) * 0.04;
    cam.position.z = 5 - fly * 1.8;
    cam.lookAt(0, -0.4 - fly * 0.5, 0);
  });

  return (
    <>
      <points
        ref={starsRef}
        geometry={stars.geometry}
        material={stars.material}
      />
      <points
        ref={planetRef}
        geometry={planet.geometry}
        material={planet.material}
        position={[0, PLANET_Y, 0]}
      />
    </>
  );
}

/** Measures the real frame rate for ~2s (after warm-up) and reports it once. */
function FpsProbe({ onResult }: { onResult: (fps: number) => void }) {
  const acc = useRef({ warm: 0, time: 0, frames: 0, done: false });
  useFrame((_, delta) => {
    const a = acc.current;
    if (a.done || delta > 0.25) return; // ignore tab-switch gaps
    if (a.warm < 0.7) {
      a.warm += delta;
      return;
    }
    a.time += delta;
    a.frames++;
    if (a.time >= 2) {
      a.done = true;
      onResult(a.frames / a.time);
    }
  });
  return null;
}

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    // Refuse software rendering: it would burn CPU instead of using a GPU.
    const opts = { failIfMajorPerformanceCaveat: true };
    const gl = (canvas.getContext("webgl2", opts) ??
      canvas.getContext("webgl", opts)) as WebGLRenderingContext | null;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

export default function HeroScene({
  onActiveChange,
}: {
  /** Tells the hero whether the 3D layer is live, so it can hide its CSS stand-in. */
  onActiveChange?: (active: boolean) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState<Tier>(() => {
    if (!canUseWebGL()) return "off";
    return document.documentElement.classList.contains("lite") ? "low" : "high";
  });
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  // Stop the render loop whenever the hero is off screen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const active = tier !== "off" && ready;
  useEffect(() => {
    onActiveChange?.(active);
  }, [active, onActiveChange]);

  const onFps = (fps: number) => {
    if (tier === "high" && fps < 48) setTier("low");
    else if (tier === "low" && fps < 30) setTier("off");
  };

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 transition-opacity duration-[1500ms] ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      {tier !== "off" && (
        <Canvas
          dpr={Math.min(window.devicePixelRatio, TIERS[tier].maxDpr)}
          frameloop={visible ? "always" : "never"}
          camera={{ position: [0, 0, 5], fov: 50 }}
          gl={{
            antialias: false,
            alpha: true,
            depth: false,
            stencil: false,
            powerPreference: "high-performance",
          }}
          onCreated={() => setReady(true)}
          style={{ pointerEvents: "none" }}
        >
          <Scene tier={tier} />
          <FpsProbe key={tier} onResult={onFps} />
        </Canvas>
      )}
    </div>
  );
}
