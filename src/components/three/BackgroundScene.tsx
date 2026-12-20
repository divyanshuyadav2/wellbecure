"use client";

import { useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useCompact, useReducedMotion } from "@/lib/hooks";
import CanvasShell from "./CanvasShell";
import { PALETTE, StudioLights, halfCapsule, pointer, scroll, seeded } from "./shared";

const BG = "#f4f9fc";

/* ---------- molecule network: floats behind the whole page ---------- */

type MoleculeNode = { p: THREE.Vector3; v: THREE.Vector3; s: number };

function makeNodes(count: number): MoleculeNode[] {
  const r = seeded(11);
  return Array.from({ length: count }, () => ({
    p: new THREE.Vector3((r() * 2 - 1) * 10, (r() * 2 - 1) * 7, -2 - r() * 6),
    v: new THREE.Vector3((r() - 0.5) * 0.25, (r() - 0.5) * 0.25, (r() - 0.5) * 0.1),
    s: 0.035 + r() * 0.05,
  }));
}

function Molecules({ count }: { count: number }) {
  const reduce = useReducedMotion();
  const group = useRef<THREE.Group>(null);
  const dots = useRef<THREE.InstancedMesh>(null);
  const lines = useRef<THREE.LineSegments>(null);

  // Simulation state lives in a ref: it changes every frame, never during render.
  const sim = useRef<MoleculeNode[]>([]);

  const linePositions = useMemo(() => new Float32Array(count * count * 3), [count]);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const mesh = dots.current;
    const seg = lines.current;
    if (!mesh || !seg || !group.current) return;
    if (sim.current.length !== count) sim.current = makeNodes(count);
    const nodes = sim.current;

    let k = 0;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!reduce) {
        n.p.addScaledVector(n.v, dt);
        if (Math.abs(n.p.x) > 10) n.v.x *= -1;
        if (Math.abs(n.p.y) > 7) n.v.y *= -1;
        if (n.p.z > -2 || n.p.z < -8) n.v.z *= -1;
      }
      dummy.position.copy(n.p);
      dummy.scale.setScalar(n.s / 0.05);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      for (let j = i + 1; j < nodes.length; j++) {
        if (n.p.distanceToSquared(nodes[j].p) < 5.5) {
          linePositions.set([n.p.x, n.p.y, n.p.z, nodes[j].p.x, nodes[j].p.y, nodes[j].p.z], k);
          k += 6;
        }
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    const attr = seg.geometry.getAttribute("position") as THREE.BufferAttribute;
    attr.needsUpdate = true;
    seg.geometry.setDrawRange(0, k / 3);

    // Scroll: the whole field drifts up slowly and turns a little.
    const t = scroll.y / scroll.vh;
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, t * 0.9, 4, dt);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, t * 0.12, 4, dt);
  });

  return (
    <group ref={group}>
      <instancedMesh ref={dots} args={[undefined, undefined, count]}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshStandardMaterial color={PALETTE.sky} roughness={0.4} />
      </instancedMesh>
      <lineSegments ref={lines}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={PALETTE.sky} transparent opacity={0.18} />
      </lineSegments>
    </group>
  );
}

/* ---------- DNA double helix ---------- */

function Helix() {
  const N = 44;
  const R = 0.95;
  const spheres = useRef<THREE.InstancedMesh>(null);
  const rungs = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const s = spheres.current;
    const r = rungs.current;
    if (!s || !r) return;
    const m = new THREE.Object3D();
    const c = new THREE.Color();
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < N; i++) {
      const theta = i * 0.4;
      const y = (i - N / 2) * 0.17;
      for (let side = 0; side < 2; side++) {
        const a = theta + side * Math.PI;
        m.position.set(Math.cos(a) * R, y, Math.sin(a) * R);
        m.quaternion.identity();
        m.scale.setScalar(1);
        m.updateMatrix();
        s.setMatrixAt(i * 2 + side, m.matrix);
        s.setColorAt(i * 2 + side, c.set(side ? PALETTE.teal : PALETTE.sky));
      }
      const dir = new THREE.Vector3(Math.cos(theta), 0, Math.sin(theta));
      m.position.set(0, y, 0);
      m.quaternion.setFromUnitVectors(up, dir);
      m.scale.set(1, R * 2, 1);
      m.updateMatrix();
      r.setMatrixAt(i, m.matrix);
    }
    s.instanceMatrix.needsUpdate = true;
    if (s.instanceColor) s.instanceColor.needsUpdate = true;
    r.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group>
      <instancedMesh ref={spheres} args={[undefined, undefined, N * 2]}>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshPhysicalMaterial roughness={0.15} clearcoat={1} clearcoatRoughness={0.1} metalness={0.05} />
      </instancedMesh>
      <instancedMesh ref={rungs} args={[undefined, undefined, N]}>
        <cylinderGeometry args={[0.025, 0.025, 1, 8]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.3} transparent opacity={0.75} />
      </instancedMesh>
    </group>
  );
}

/* ---------- floating two-tone capsules ---------- */

const PAIRS: [string, string][] = [
  [PALETTE.sky, PALETTE.white],
  [PALETTE.teal, PALETTE.white],
  [PALETTE.blue, PALETTE.mint],
  [PALETTE.orange, PALETTE.white],
  [PALETTE.white, PALETTE.sky],
];

function Capsules({ count }: { count: number }) {
  const reduce = useReducedMotion();
  const geometry = useMemo(() => halfCapsule(), []);
  const refs = useRef<(THREE.Group | null)[]>([]);
  const items = useMemo(() => {
    const r = seeded(7);
    return Array.from({ length: count }, (_, i) => ({
      // kept to the right of the helix centre so they never sit behind the headline
      base: new THREE.Vector3(-1.2 + r() * 3.6, (r() * 2 - 1) * 3, (r() * 2 - 1) * 2.2),
      rot: new THREE.Euler(r() * 6, r() * 6, r() * 6),
      spin: [(r() - 0.5) * 0.8, (r() - 0.5) * 0.8] as const,
      scale: 0.5 + r() * 0.5,
      phase: r() * Math.PI * 2,
      pair: PAIRS[i % PAIRS.length],
    }));
  }, [count]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    items.forEach((c, i) => {
      const g = refs.current[i];
      if (!g) return;
      const bob = reduce ? 0 : Math.sin(t * 0.8 + c.phase) * 0.18;
      g.position.set(c.base.x, c.base.y + bob, c.base.z);
      if (!reduce) {
        g.rotation.x += delta * c.spin[0];
        g.rotation.y += delta * c.spin[1];
      }
    });
  });

  return items.map((c, i) => (
    <group
      key={i}
      ref={(el) => {
        refs.current[i] = el;
      }}
      rotation={c.rot}
      scale={c.scale}
    >
      <mesh geometry={geometry}>
        <meshPhysicalMaterial color={c.pair[0]} roughness={0.2} clearcoat={1} clearcoatRoughness={0.08} />
      </mesh>
      <mesh geometry={geometry} rotation={[Math.PI, 0, 0]}>
        <meshPhysicalMaterial color={c.pair[1]} roughness={0.2} clearcoat={1} clearcoatRoughness={0.08} />
      </mesh>
    </group>
  ));
}

/* ---------- glowing orbit rings (the only things bright enough to bloom) ---------- */

function Rings() {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  const reduce = useReducedMotion();
  useFrame((_, delta) => {
    if (reduce) return;
    if (a.current) a.current.rotation.z += delta * 0.25;
    if (b.current) b.current.rotation.z -= delta * 0.18;
  });
  return (
    <>
      <mesh ref={a} rotation={[1.25, 0.2, 0]}>
        <torusGeometry args={[2.05, 0.012, 12, 160]} />
        <meshBasicMaterial color={[0.4, 2.2, 3]} toneMapped={false} />
      </mesh>
      <mesh ref={b} rotation={[1.0, -0.5, 0.4]}>
        <torusGeometry args={[2.45, 0.008, 12, 160]} />
        <meshBasicMaterial color={[0.3, 2.4, 2]} toneMapped={false} />
      </mesh>
    </>
  );
}

/* ---------- DNA journey: helix + capsules + rings travel with the page ---------- */

/** How far (in viewport heights) the hero pose lasts before the helix moves into the background. */
const HERO_END = 0.45;
const AMBIENT_START = 1.25;
/** Viewport heights per crossing from one side of the page to the other. */
const CROSS_EVERY = 3.2;

/**
 * Hero: big and bright on the right.
 * After the hero: it sinks back into the fog (so text stays readable), weaves
 * between the left and right edges as you scroll, and twists with the scroll.
 */
function DnaJourney({ compact, startAmbient }: { compact: boolean; startAmbient: boolean }) {
  const group = useRef<THREE.Group>(null);
  const helix = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  const spin = useRef(0);
  const reduce = useReducedMotion();
  const depthPoint = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g || !helix.current || !orbit.current) return;
    const dt = Math.min(delta, 0.05);
    // viewport heights scrolled; sub-pages start already in the background pose
    const t = scroll.y / scroll.vh + (startAmbient ? AMBIENT_START : 0);
    const k = THREE.MathUtils.smoothstep(t, HERO_END, AMBIENT_START); // 0 = hero, 1 = background

    // Which side of the page: +1 right, -1 left, with quick crossings in between.
    const wave = Math.cos((Math.max(t - AMBIENT_START, 0) / CROSS_EVERY) * Math.PI);
    const side = Math.tanh(wave * 2.6) / Math.tanh(2.6);

    // Deep in the fog it turns into a soft watermark, so text on top stays easy to read.
    const z = THREE.MathUtils.lerp(0, -7, k);
    const halfW = state.viewport.getCurrentViewport(state.camera, depthPoint.set(0, 0, z)).width / 2;

    const hero = { x: compact ? 1.5 : 2.9, y: compact ? -3.1 : -0.25 };
    // near the page edges, where there is the least text
    const away = { x: side * halfW * (compact ? 0.6 : 0.78), y: Math.sin(t * 0.7) * 0.6 };

    const tx = THREE.MathUtils.lerp(hero.x, away.x, k) + pointer.x * 0.25;
    const ty = THREE.MathUtils.lerp(hero.y, away.y, k);
    const tz = z;
    const tilt = 0.35 * THREE.MathUtils.lerp(1, side, k);
    // bigger when far away, so it keeps its size on screen
    const s = (compact ? 0.55 : 0.8) * THREE.MathUtils.lerp(1, 1.5, k);

    // Under reduced motion the canvas only draws on demand, so jump straight to the pose.
    const follow = (cur: number, target: number, speed: number) =>
      reduce ? target : THREE.MathUtils.damp(cur, target, speed, dt);

    g.position.set(follow(g.position.x, tx, 2.5), follow(g.position.y, ty, 3), follow(g.position.z, tz, 3));
    g.rotation.x = follow(g.rotation.x, -pointer.y * 0.15, 3);
    g.rotation.z = follow(g.rotation.z, tilt, 2.5);
    g.scale.setScalar(follow(g.scale.x, s, 3));

    // The helix twists as you scroll (reads as climbing), plus a slow idle turn.
    if (!reduce) spin.current += dt * 0.35;
    helix.current.rotation.y = follow(helix.current.rotation.y, spin.current + t * 1.5, 6);
    // Capsules circle the helix as you scroll.
    orbit.current.rotation.y = follow(orbit.current.rotation.y, t * 0.9, 4);
  });

  return (
    <group ref={group}>
      <group ref={helix}>
        <Helix />
      </group>
      <Rings />
      <group ref={orbit}>
        <Capsules count={compact ? 5 : 9} />
      </group>
    </group>
  );
}

function CameraRig() {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const cam = state.camera;
    cam.position.x = THREE.MathUtils.damp(cam.position.x, pointer.x * 0.5, 2, dt);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, pointer.y * 0.35, 2, dt);
    cam.lookAt(0, 0, 0);
  });
  return null;
}

/** Fixed full-page canvas. Text stays in real HTML on top of it. */
export default function BackgroundScene() {
  const compact = useCompact();
  // The helix travels with every page; only the home page opens on the big hero pose.
  const isHome = usePathname() === "/";
  const [inHero, setInHero] = useState(true);

  useEffect(() => {
    const check = () => setInHero(window.scrollY < window.innerHeight * 1.2);
    window.addEventListener("scroll", check, { passive: true });
    check();
    return () => window.removeEventListener("scroll", check);
  }, []);

  return (
    <CanvasShell
      alwaysOn
      className="pointer-events-none fixed inset-0 -z-10"
      camera={{ position: [0, 0, 9], fov: 42 }}
      fallback={<div className="hero-fallback absolute inset-0" />}
    >
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 9, 20]} />
      <StudioLights />
      <CameraRig />
      <Molecules count={compact ? 28 : 60} />
      <DnaJourney compact={compact} startAmbient={!isHome} />
      {!compact && isHome && (
        <EffectComposer enabled={inHero} multisampling={0}>
          <Bloom mipmapBlur intensity={0.7} luminanceThreshold={1} luminanceSmoothing={0.2} />
        </EffectComposer>
      )}
    </CanvasShell>
  );
}
