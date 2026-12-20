"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/lib/hooks";
import CanvasShell from "./CanvasShell";
import { PALETTE, pointer } from "./shared";

/**
 * Abstract "Pan India" network: real city positions (latitude/longitude),
 * no country outline. Lines grow out from the Mumbai hub when the section
 * comes into view, then small pulses keep travelling along them.
 */
const HUB: [number, number] = [19.08, 72.88]; // Mumbai
const CITIES: [number, number][] = [
  [28.61, 77.21], [22.57, 88.36], [13.08, 80.27], [12.97, 77.59], [17.39, 78.49],
  [23.02, 72.57], [18.52, 73.86], [26.91, 75.79], [26.85, 80.95], [25.32, 82.97],
  [25.59, 85.14], [23.26, 77.41], [21.15, 79.09], [26.14, 91.74], [9.93, 76.27],
  [30.73, 76.78], [20.3, 85.82], [22.72, 75.86], [21.17, 72.83], [15.3, 74.12],
  [31.1, 77.17], [11.02, 76.96], [24.58, 73.71], [21.25, 81.63],
];

const project = ([lat, lon]: [number, number]) =>
  new THREE.Vector3((lon - 81) * 0.19, (lat - 21) * 0.19, 0);

function Network() {
  const reduce = useReducedMotion();
  const group = useRef<THREE.Group>(null);
  const progress = useRef(reduce ? 10 : 0);
  const pulses = useRef<THREE.InstancedMesh>(null);
  const cityDots = useRef<THREE.InstancedMesh>(null);

  const hub = useMemo(() => project(HUB), []);
  const arcs = useMemo(
    () =>
      CITIES.map((c, i) => {
        const end = project(c);
        const mid = hub.clone().lerp(end, 0.5);
        mid.z = 0.25 + hub.distanceTo(end) * 0.35;
        const curve = new THREE.QuadraticBezierCurve3(hub, mid, end);
        const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(48));
        geometry.setDrawRange(0, 0);
        const line = new THREE.Line(
          geometry,
          new THREE.LineBasicMaterial({ color: PALETTE.sky, transparent: true, opacity: 0.55 }),
        );
        return { curve, geometry, line, end, delay: i * 0.08 };
      }),
    [hub],
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    // real time (not frame-capped) so slow devices still finish the reveal
    progress.current += Math.min(delta, 0.25);
    const p = progress.current;
    const t = state.clock.elapsedTime;

    arcs.forEach((a, i) => {
      const grow = THREE.MathUtils.clamp((p - a.delay) / 1.2, 0, 1);
      a.geometry.setDrawRange(0, Math.floor(grow * 49));

      // pulse travelling along the line
      const u = ((t * 0.35 + i * 0.13) % 1) * grow;
      dummy.position.copy(a.curve.getPoint(u));
      dummy.scale.setScalar(grow >= 1 && !reduce ? 1 : 0.0001);
      dummy.updateMatrix();
      pulses.current?.setMatrixAt(i, dummy.matrix);

      // city dot pops in when its line arrives
      dummy.position.copy(a.end);
      const pop = THREE.MathUtils.clamp((p - a.delay - 1) / 0.4, 0, 1);
      dummy.scale.setScalar(pop * (1 + (reduce ? 0 : Math.sin(t * 2 + i) * 0.15)));
      dummy.updateMatrix();
      cityDots.current?.setMatrixAt(i, dummy.matrix);
    });
    if (pulses.current) pulses.current.instanceMatrix.needsUpdate = true;
    if (cityDots.current) cityDots.current.instanceMatrix.needsUpdate = true;

    const g = group.current;
    if (g) {
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -0.55 - pointer.y * 0.12, 3, dt);
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.25 + (reduce ? 0 : Math.sin(t * 0.3) * 0.08), 3, dt);
    }
  });

  return (
    <group ref={group} position={[0.15, 0.35, 0]} scale={0.88}>
      {arcs.map((a, i) => (
        <primitive key={i} object={a.line} />
      ))}
      <instancedMesh ref={cityDots} args={[undefined, undefined, CITIES.length]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color={PALETTE.teal} emissive={PALETTE.teal} emissiveIntensity={0.6} />
      </instancedMesh>
      <instancedMesh ref={pulses} args={[undefined, undefined, CITIES.length]}>
        <sphereGeometry args={[0.04, 10, 10]} />
        <meshBasicMaterial color={PALETTE.sky} />
      </instancedMesh>
      <mesh position={hub}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial color={PALETTE.orange} emissive={PALETTE.orange} emissiveIntensity={0.5} />
      </mesh>
      <HubRipple position={hub} />
    </group>
  );
}

function HubRipple({ position }: { position: THREE.Vector3 }) {
  const ring = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.MeshBasicMaterial>(null);
  const reduce = useReducedMotion();
  useFrame((state) => {
    if (!ring.current || !material.current) return;
    const k = reduce ? 0.5 : (state.clock.elapsedTime * 0.6) % 1;
    ring.current.scale.setScalar(1 + k * 1.6);
    material.current.opacity = 0.6 * (1 - k);
  });
  return (
    <mesh ref={ring} position={position}>
      <ringGeometry args={[0.18, 0.22, 48]} />
      <meshBasicMaterial ref={material} color={PALETTE.orange} transparent side={THREE.DoubleSide} />
    </mesh>
  );
}

export default function NetworkScene({ className }: { className?: string }) {
  return (
    <CanvasShell className={className} camera={{ position: [0, 0, 6.2], fov: 40 }}>
      <ambientLight intensity={1} />
      <directionalLight position={[2, 3, 4]} intensity={1.2} />
      <Network />
    </CanvasShell>
  );
}
