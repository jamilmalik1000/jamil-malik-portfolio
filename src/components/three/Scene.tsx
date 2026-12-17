"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  PerformanceMonitor,
  Sparkles,
} from "@react-three/drei";
import { Suspense, createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { pointerState, scrollState } from "@/lib/scroll-state";
import { useTheme, type Theme } from "@/lib/theme";

/* Palette: coolors.co/palette/8ecae6-219ebc-023047-ffb703-fb8500 */
const SKY = "#8ecae6";
const OCEAN = "#219ebc";
const NAVY = "#023047";
const AMBER = "#ffb703";
const ORANGE = "#fb8500";

type Palette = {
  gem: string;
  gemEmissive: string;
  bars: [string, string];
  halo: string;
  rings: [string, string, string];
  objects: [string, string, string, string];
  fog: string;
  particles: string[];
  particleBlend: THREE.Blending;
  particleOpacity: number;
  ambient: number;
  key: string;
  orbit: string;
  rim: string;
  sparkles: string;
};

const PALETTES: Record<Theme, Palette> = {
  dark: {
    gem: OCEAN,
    gemEmissive: NAVY,
    bars: [SKY, AMBER],
    halo: SKY,
    rings: [SKY, AMBER, ORANGE],
    objects: [SKY, OCEAN, AMBER, ORANGE],
    fog: "#011823",
    particles: [SKY, OCEAN, AMBER, "#ffffff"],
    particleBlend: THREE.AdditiveBlending,
    particleOpacity: 0.85,
    ambient: 0.25,
    key: SKY,
    orbit: AMBER,
    rim: ORANGE,
    sparkles: SKY,
  },
  light: {
    gem: NAVY,
    gemEmissive: OCEAN,
    bars: [OCEAN, ORANGE],
    halo: OCEAN,
    rings: [OCEAN, ORANGE, SKY],
    objects: [SKY, OCEAN, AMBER, ORANGE],
    fog: "#f3f9fc",
    particles: [OCEAN, NAVY, ORANGE, SKY],
    particleBlend: THREE.NormalBlending,
    particleOpacity: 0.55,
    ambient: 0.9,
    key: "#ffffff",
    orbit: AMBER,
    rim: OCEAN,
    sparkles: ORANGE,
  },
};

const PaletteCtx = createContext<Palette>(PALETTES.dark);

/* ── Voice core: faceted crystal + live waveform ring + orbiting call nodes ── */
const BARS = 72;
const RING_R = 1.75;

function Core() {
  const pal = useContext(PaletteCtx);
  const group = useRef<THREE.Group>(null!);
  const gem = useRef<THREE.Mesh>(null!);
  const bars = useRef<THREE.InstancedMesh>(null!);
  const wave = useRef<THREE.Group>(null!);
  const rings = useRef<THREE.Group>(null!);
  const nodes = useRef<THREE.Group>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const size = useThree((s) => s.size);

  // Bars are coloured along a symmetric gradient around the ring
  useEffect(() => {
    const a = new THREE.Color(pal.bars[0]);
    const b = new THREE.Color(pal.bars[1]);
    const c = new THREE.Color();
    for (let i = 0; i < BARS; i++) {
      const t = 0.5 - 0.5 * Math.cos((i / BARS) * Math.PI * 2);
      bars.current.setColorAt(i, c.copy(a).lerp(b, t));
    }
    if (bars.current.instanceColor) bars.current.instanceColor.needsUpdate = true;
  }, [pal]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const h = scrollState.hero;
    const v = Math.min(Math.abs(scrollState.velocity) * 0.02, 0.6);
    const wide = size.width >= 900;
    // Narrow screens: smaller and pushed off to the right edge so copy stays clean
    const baseX = wide ? 1.9 : 1.35;
    const baseY = wide ? 0 : 0.35;
    const baseS = wide ? 1 : 0.5;

    // Cinematic move: drifts right, recedes as the hero scrolls away
    const g = group.current;
    g.position.x = THREE.MathUtils.damp(g.position.x, baseX + h * (wide ? 1.2 : 0.8), 4, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, baseY + h * 0.6 - scrollState.progress * 0.8, 4, dt);
    g.position.z = THREE.MathUtils.damp(g.position.z, -h * 2.5, 4, dt);
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, baseS, 4, dt));
    // Gentle tilt toward the pointer (ring stays facing the viewer)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointerState.y * 0.3, 3, dt);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointerState.x * 0.4, 3, dt);

    // Crystal
    gem.current.rotation.x += dt * 0.22;
    gem.current.rotation.y += dt * (0.32 + v);
    gem.current.scale.setScalar(1 + Math.sin(t * 2.2) * 0.035);

    // Waveform: a "speaking" envelope modulating layered sines per bar
    const talk = 0.45 + 0.55 * Math.abs(Math.sin(t * 0.85) * Math.sin(t * 0.33 + 1));
    for (let i = 0; i < BARS; i++) {
      const a = (i / BARS) * Math.PI * 2;
      const amp =
        0.5 * Math.abs(Math.sin(t * 3.1 + i * 0.45)) +
        0.32 * Math.abs(Math.sin(t * 5.3 - i * 0.9)) +
        0.18 * Math.abs(Math.sin(t * 1.7 + i * 0.21));
      const len = 0.08 + amp * talk * (0.75 + v);
      const r = RING_R + len / 2;
      dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
      dummy.rotation.set(0, 0, a - Math.PI / 2);
      dummy.scale.set(1, len, 1);
      dummy.updateMatrix();
      bars.current.setMatrixAt(i, dummy.matrix);
    }
    bars.current.instanceMatrix.needsUpdate = true;
    wave.current.rotation.z += dt * 0.12;

    rings.current.rotation.z -= dt * 0.08;
    nodes.current.children.forEach((n, i) => {
      const speed = i === 0 ? 0.6 : -0.45;
      const rad = i === 0 ? 2.55 : 3.0;
      n.position.set(Math.cos(t * speed + i * 2) * rad, Math.sin(t * speed + i * 2) * rad, 0);
    });
  });

  return (
    <group ref={group}>
      {/* Faceted crystal */}
      <mesh ref={gem}>
        <icosahedronGeometry args={[0.95, 0]} />
        <meshPhysicalMaterial
          color={pal.gem}
          emissive={pal.gemEmissive}
          emissiveIntensity={0.25}
          metalness={0.35}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
          flatShading
          envMapIntensity={1.7}
        />
      </mesh>
      {/* Inner halo line */}
      <mesh>
        <torusGeometry args={[RING_R - 0.12, 0.006, 8, 180]} />
        <meshBasicMaterial color={pal.halo} transparent opacity={0.55} toneMapped={false} />
      </mesh>
      {/* Live waveform bars */}
      <group ref={wave}>
        <instancedMesh ref={bars} args={[undefined, undefined, BARS]} frustumCulled={false}>
          <boxGeometry args={[0.045, 1, 0.045]} />
          <meshBasicMaterial toneMapped={false} />
        </instancedMesh>
      </group>
      {/* Orbits with travelling call nodes */}
      <group ref={rings}>
        <mesh>
          <torusGeometry args={[2.55, 0.004, 8, 200]} />
          <meshBasicMaterial color={pal.rings[0]} transparent opacity={0.28} />
        </mesh>
        <mesh>
          <torusGeometry args={[3.0, 0.003, 8, 200]} />
          <meshBasicMaterial color={pal.rings[1]} transparent opacity={0.2} />
        </mesh>
      </group>
      <group ref={nodes}>
        <mesh>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color={pal.rings[1]} toneMapped={false} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color={pal.rings[0]} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/* ── Interactive floating objects ─────────────────────────────── */
type Shape = "oct" | "knot" | "box" | "dodeca" | "torus" | "cone";

function Geometry({ shape }: { shape: Shape }) {
  switch (shape) {
    case "oct":
      return <octahedronGeometry args={[0.42, 0]} />;
    case "knot":
      return <torusKnotGeometry args={[0.28, 0.09, 96, 12]} />;
    case "box":
      return <boxGeometry args={[0.5, 0.5, 0.5]} />;
    case "dodeca":
      return <dodecahedronGeometry args={[0.36, 0]} />;
    case "torus":
      return <torusGeometry args={[0.32, 0.11, 16, 48]} />;
    default:
      return <coneGeometry args={[0.3, 0.55, 4]} />;
  }
}

function FloatingObject({
  position,
  shape,
  tone,
  speed,
  depth,
}: {
  position: [number, number, number];
  shape: Shape;
  tone: number;
  speed: number;
  depth: number;
}) {
  const pal = useContext(PaletteCtx);
  const color = pal.objects[tone];
  const mesh = useRef<THREE.Mesh>(null!);
  const mat = useRef<THREE.MeshStandardMaterial>(null!);
  const [hovered, setHovered] = useState(false);
  const spin = useRef(0);

  useFrame((_, dt) => {
    const m = mesh.current;
    spin.current = THREE.MathUtils.damp(spin.current, 0, 2, dt);
    m.rotation.x += dt * (0.3 * speed + spin.current);
    m.rotation.y += dt * (0.4 * speed + spin.current);
    const s = hovered ? 1.2 : 0.78;
    m.scale.setScalar(THREE.MathUtils.damp(m.scale.x, s, 6, dt));
    // Parallax: near objects move more with pointer and scroll
    m.position.x = THREE.MathUtils.damp(m.position.x, position[0] + pointerState.x * depth * 0.6, 3, dt);
    m.position.y = THREE.MathUtils.damp(
      m.position.y,
      position[1] + pointerState.y * depth * 0.4 + scrollState.progress * depth * 5,
      3,
      dt,
    );
    mat.current.emissiveIntensity = THREE.MathUtils.damp(mat.current.emissiveIntensity, hovered ? 1.4 : 0.12, 6, dt);
  });

  return (
    <Float speed={speed * 1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh
        ref={mesh}
        position={position}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "";
        }}
        onClick={(e) => {
          e.stopPropagation();
          spin.current = 9;
        }}
      >
        <Geometry shape={shape} />
        <meshStandardMaterial
          ref={mat}
          color={color}
          emissive={color}
          emissiveIntensity={0.2}
          metalness={0.7}
          roughness={0.2}
          envMapIntensity={1.2}
        />
      </mesh>
    </Float>
  );
}

// tone indexes Palette.objects: 0 sky/ocean · 1 ocean/navy · 2 amber · 3 orange
const OBJECTS: { position: [number, number, number]; shape: Shape; tone: number; speed: number; depth: number }[] = [
  // Left-side objects hug the frame edge so they never sit behind the hero copy
  { position: [-5.6, 2.5, -2], shape: "oct", tone: 1, speed: 1.1, depth: 0.9 },
  { position: [3.4, 2.0, -1.5], shape: "knot", tone: 2, speed: 0.9, depth: 0.7 },
  { position: [-5.2, -2.7, -0.5], shape: "torus", tone: 0, speed: 1.3, depth: 1.2 },
  { position: [3.8, -1.6, 0], shape: "dodeca", tone: 3, speed: 1, depth: 1 },
  { position: [-5.2, -0.2, -2.5], shape: "box", tone: 2, speed: 0.8, depth: 0.5 },
  { position: [5.6, 0.4, -3], shape: "cone", tone: 1, speed: 1.2, depth: 0.45 },
  { position: [0.6, 3.1, -2.5], shape: "torus", tone: 3, speed: 0.9, depth: 0.5 },
  { position: [-0.8, -3.2, -1.8], shape: "oct", tone: 0, speed: 1.1, depth: 0.6 },
];

/* ── Starfield particles ─────────────────────────────────────── */
function Particles({ count }: { count: number }) {
  const pal = useContext(PaletteCtx);
  const points = useRef<THREE.Points>(null!);
  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const colors = pal.particles.map((c) => new THREE.Color(c));
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 16;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi) - 4;
      const c = colors[i % colors.length];
      col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, [count, pal]);

  useFrame((_, dt) => {
    points.current.rotation.y += dt * 0.015;
    points.current.rotation.x = scrollState.progress * 0.6;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        key={pal.particleBlend}
        size={0.035}
        vertexColors
        transparent
        opacity={pal.particleOpacity}
        sizeAttenuation
        depthWrite={false}
        blending={pal.particleBlend}
      />
    </points>
  );
}

/* ── Dynamic lights + camera rig ─────────────────────────────── */
function Rig() {
  const pal = useContext(PaletteCtx);
  const { camera } = useThree();
  const key = useRef<THREE.PointLight>(null!);
  const orbit = useRef<THREE.PointLight>(null!);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    // Pointer-following key light
    key.current.position.x = THREE.MathUtils.damp(key.current.position.x, pointerState.x * 6, 4, dt);
    key.current.position.y = THREE.MathUtils.damp(key.current.position.y, pointerState.y * 4, 4, dt);
    // Orbiting warm rim light
    orbit.current.position.set(Math.cos(t * 0.5) * 5, Math.sin(t * 0.7) * 2.5, Math.sin(t * 0.5) * 5);
    // Camera drifts with pointer and dollies as you scroll
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerState.x * 0.6, 2.5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointerState.y * 0.4, 2.5, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 8 + scrollState.hero * 1.2, 2.5, dt);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={pal.ambient} />
      <pointLight ref={key} position={[0, 0, 4]} intensity={40} color={pal.key} distance={18} />
      <pointLight ref={orbit} intensity={30} color={pal.orbit} distance={16} />
      <directionalLight position={[-5, 5, 2]} intensity={0.7} color={pal.rim} />
    </>
  );
}

export default function Scene() {
  const theme = useTheme();
  const pal = PALETTES[theme];
  const [dpr, setDpr] = useState(1.5);
  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches;
  const objects = isMobile ? OBJECTS.slice(0, 5) : OBJECTS;

  return (
    <Canvas
      dpr={[1, dpr]}
      camera={{ position: [0, 0, 8], fov: 45 }}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
    >
      <PaletteCtx.Provider value={pal}>
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(isMobile ? 1.25 : 1.75)} />
        <fog attach="fog" args={[pal.fog, 9, 24]} />
        <Rig />
        <Suspense fallback={null}>
          <Environment resolution={128} frames={1}>
            <Lightformer form="rect" intensity={3} color={OCEAN} position={[-5, 2, -3]} scale={[6, 3, 1]} />
            <Lightformer form="rect" intensity={2.5} color={AMBER} position={[5, -1, -3]} scale={[6, 3, 1]} />
            <Lightformer form="ring" intensity={2} color={SKY} position={[0, 5, 2]} scale={3} />
            <Lightformer form="rect" intensity={1.5} color="#ffffff" position={[0, 0, 6]} scale={[10, 2, 1]} />
          </Environment>
          <Core />
          {objects.map((o, i) => (
            <FloatingObject key={i} {...o} />
          ))}
        </Suspense>
        <Particles count={isMobile ? 700 : 1800} />
        <Sparkles
          key={pal.sparkles}
          count={isMobile ? 30 : 70}
          scale={[12, 8, 6]}
          size={2.2}
          speed={0.35}
          color={pal.sparkles}
          opacity={0.6}
        />
      </PaletteCtx.Provider>
    </Canvas>
  );
}
