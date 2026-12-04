"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import HeroFallback from "./HeroFallback";

const BLUE = "#1d4ed8";
const INK = "#141414";

/** Evenly distribute n points on a sphere (deterministic, no randomness → no hydration noise). */
function fibonacciSphere(n: number, radius: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pts.push(new THREE.Vector3(Math.cos(t) * r * radius, y * radius, Math.sin(t) * r * radius));
  }
  return pts;
}

/** "AI" node network: small spheres wired to the core and to nearest neighbours. */
function Network({ count, radius }: { count: number; radius: number }) {
  const nodes = useMemo(() => fibonacciSphere(count, radius), [count, radius]);

  const geometry = useMemo(() => {
    const positions: number[] = [];
    nodes.forEach((p, i) => {
      positions.push(0, 0, 0, p.x, p.y, p.z);
      const nearest = nodes
        .map((q, j) => ({ j, d: p.distanceTo(q) }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      for (const { j } of nearest) {
        const q = nodes[j];
        positions.push(p.x, p.y, p.z, q.x, q.y, q.z);
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return g;
  }, [nodes]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <group>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial color={BLUE} transparent opacity={0.28} />
      </lineSegments>
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[i % 3 === 0 ? 0.13 : 0.08, 16, 16]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? BLUE : i % 3 === 1 ? INK : "#ffffff"}
            roughness={0.45}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Floating "browser window" — the web-development half of the story. */
function Panel({
  position,
  rotation,
  phase,
  reduced,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  phase: number;
  reduced: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.6, 1.0, 0.05)), []);
  useEffect(() => () => edges.dispose(), [edges]);

  useFrame((state) => {
    if (reduced || !ref.current) return;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.9 + phase) * 0.12;
  });

  return (
    <group ref={ref} position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[1.6, 1.0, 0.05]} />
        <meshStandardMaterial color="#ffffff" roughness={0.6} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={INK} transparent opacity={0.55} />
      </lineSegments>
      <mesh position={[0, 0.3, 0.035]}>
        <boxGeometry args={[1.3, 0.08, 0.01]} />
        <meshStandardMaterial color={BLUE} />
      </mesh>
      <mesh position={[-0.25, 0.08, 0.035]}>
        <boxGeometry args={[0.8, 0.055, 0.01]} />
        <meshStandardMaterial color="#d9d5cb" />
      </mesh>
      <mesh position={[-0.35, -0.08, 0.035]}>
        <boxGeometry args={[0.6, 0.055, 0.01]} />
        <meshStandardMaterial color="#d9d5cb" />
      </mesh>
      <mesh position={[-0.42, -0.3, 0.035]}>
        <boxGeometry args={[0.42, 0.18, 0.01]} />
        <meshStandardMaterial color="#dbe5ff" />
      </mesh>
    </group>
  );
}

function Scene({
  reduced,
  mobile,
  pointer,
}: {
  reduced: boolean;
  mobile: boolean;
  pointer: React.RefObject<{ x: number; y: number }>;
}) {
  const { viewport } = useThree();
  const root = useRef<THREE.Group>(null);
  const core = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  const coreEdges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.06, 1)),
    [],
  );
  useEffect(() => () => coreEdges.dispose(), [coreEdges]);

  useFrame((_, delta) => {
    const g = root.current;
    if (!g) return;
    const p = pointer.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, p.x * 0.5, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -p.y * 0.28, 3, delta);
    if (reduced) return;
    if (core.current) {
      core.current.rotation.y += delta * 0.22;
      core.current.rotation.x += delta * 0.07;
    }
    if (shell.current) shell.current.rotation.y -= delta * 0.09;
    if (ring1.current) ring1.current.rotation.z += delta * 0.14;
    if (ring2.current) ring2.current.rotation.x += delta * 0.11;
  });

  // Fit the composition (≈6.4 units tall) into whatever box the page gives us.
  const fit = Math.min(1, viewport.width / 6.6, viewport.height / 6.4);

  return (
    <group ref={root} scale={fit}>
      <group ref={core}>
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial color={BLUE} flatShading roughness={0.4} metalness={0.1} />
        </mesh>
        <lineSegments geometry={coreEdges}>
          <lineBasicMaterial color="#faf8f4" transparent opacity={0.55} />
        </lineSegments>
      </group>

      <mesh ref={shell}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial wireframe color={INK} transparent opacity={0.16} />
      </mesh>

      <mesh ref={ring1} rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[2.3, 0.012, 8, 160]} />
        <meshBasicMaterial color={INK} transparent opacity={0.6} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 3, Math.PI / 5, 0]}>
        <torusGeometry args={[1.95, 0.02, 8, 160]} />
        <meshBasicMaterial color={BLUE} />
      </mesh>

      <Network count={mobile ? 8 : 14} radius={2.05} />

      <Panel position={[1.55, 1.55, 0.9]} rotation={[0.05, -0.45, 0.08]} phase={0} reduced={reduced} />
      {!mobile && (
        <Panel position={[-1.9, -1.45, 0.6]} rotation={[-0.05, 0.5, -0.06]} phase={2.1} reduced={reduced} />
      )}
    </group>
  );
}

function supportsWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  // This component is loaded with `ssr: false`, so browser APIs are safe in lazy initialisers.
  const [supported] = useState<boolean>(() => supportsWebGL());
  const [inView, setInView] = useState(true);
  const [reduced, setReduced] = useState<boolean>(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [mobile, setMobile] = useState<boolean>(() => window.matchMedia("(max-width: 767px)").matches);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mb = window.matchMedia("(max-width: 767px)");
    const sync = () => {
      setReduced(rm.matches);
      setMobile(mb.matches);
    };
    rm.addEventListener("change", sync);
    mb.addEventListener("change", sync);
    return () => {
      rm.removeEventListener("change", sync);
      mb.removeEventListener("change", sync);
    };
  }, []);

  // Pause rendering whenever the hero is scrolled out of view.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Window-wide pointer parallax (fine pointers only; touch devices just idle-rotate).
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={wrap} className="relative h-full w-full">
      <HeroFallback
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      />
      {supported && (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        >
          <Canvas
            flat
            dpr={[1, mobile ? 1.5 : 1.75]}
            camera={{ position: [0, 0, 10], fov: 35 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            frameloop={reduced ? "demand" : inView ? "always" : "never"}
            onCreated={() => setReady(true)}
            aria-hidden="true"
          >
            <ambientLight intensity={1.15} />
            <directionalLight position={[4, 5, 6]} intensity={2.2} />
            <directionalLight position={[-5, -2, 3]} intensity={0.7} color="#9db4ff" />
            <Scene reduced={reduced} mobile={mobile} pointer={pointer} />
          </Canvas>
        </div>
      )}
    </div>
  );
}
