"use client";

import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/** Colours used by every 3D scene. Change them here to re-theme all 3D at once. */
export const PALETTE = {
  sky: "#0ea5e9",
  blue: "#2563eb",
  teal: "#14b8a6",
  mint: "#99f6e4",
  white: "#ffffff",
  orange: "#f26522",
  navy: "#0b2540",
};

/** Small seeded random generator so scenes look the same on every visit. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Shared mouse + scroll input, read inside useFrame (no re-renders). */
export const pointer = { x: 0, y: 0 };
export const scroll = { y: 0, vh: 1 };

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true },
  );
  const onScroll = () => {
    scroll.y = window.scrollY;
    scroll.vh = window.innerHeight || 1;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
}

/** Half a capsule (dome + body), built once and mirrored for the other half. */
export function halfCapsule(radius = 0.32, length = 0.7) {
  const points: THREE.Vector2[] = [];
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * (Math.PI / 2);
    points.push(new THREE.Vector2(Math.sin(a) * radius, length / 2 + Math.cos(a) * radius));
  }
  points.push(new THREE.Vector2(radius, 0));
  return new THREE.LatheGeometry(points, 36);
}

/** Soft studio reflections built from light panels, so nothing is downloaded. */
export function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <directionalLight position={[-5, -2, 2]} intensity={0.5} color={PALETTE.sky} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 6]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={1.5} color={PALETTE.mint} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#bae6fd" position={[6, 0, 2]} rotation-y={-Math.PI / 2} scale={[8, 4, 1]} />
        <Lightformer form="circle" intensity={2} position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={4} />
      </Environment>
    </>
  );
}
