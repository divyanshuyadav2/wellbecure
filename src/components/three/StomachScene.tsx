"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/lib/hooks";
import CanvasShell from "./CanvasShell";
import { PALETTE, StudioLights, pointer, seeded } from "./shared";

/**
 * Stylised stomach built from a tube whose radius changes along its length:
 * oesophagus → fundus → body → pylorus → duodenum. A glowing point network
 * floats around it, like the division artwork.
 */
function stomachGeometry() {
  const curve = new THREE.CatmullRomCurve3(
    [
      [-0.35, 2.1], [-0.3, 1.45], [-0.55, 0.95], [-0.95, 0.35], [-1.0, -0.35],
      [-0.6, -0.95], [0.1, -1.15], [0.75, -0.85], [1.1, -0.3], [1.15, 0.2],
      [1.45, 0.35], [1.75, 0.05], [1.8, -0.55],
    ].map(([x, y], i) => new THREE.Vector3(x, y, Math.sin(i * 0.7) * 0.12)),
  );
  const tubular = 160;
  const radial = 40;
  const geometry = new THREE.TubeGeometry(curve, tubular, 1, radial, false);
  // Radius profile along the tube (0 → 1).
  const radius = (u: number) => {
    const bump = (c: number, w: number) => Math.exp(-((u - c) ** 2) / (2 * w * w));
    return 0.14 + 0.62 * bump(0.38, 0.16) + 0.3 * bump(0.6, 0.12) - 0.04 * bump(0.78, 0.04);
  };
  const pos = geometry.getAttribute("position") as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i <= tubular; i++) {
    const u = i / tubular;
    const center = curve.getPointAt(u);
    const r = Math.max(0.1, radius(u));
    for (let j = 0; j <= radial; j++) {
      const k = i * (radial + 1) + j;
      v.fromBufferAttribute(pos, k).sub(center).multiplyScalar(r).add(center);
      pos.setXYZ(k, v.x, v.y, v.z);
    }
  }
  geometry.computeVertexNormals();
  geometry.center();
  return geometry;
}

function Stomach({ hovered }: { hovered: boolean }) {
  const reduce = useReducedMotion();
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.MeshPhysicalMaterial>(null);
  const geometry = useMemo(() => stomachGeometry(), []);
  const nodes = useMemo(() => {
    const r = seeded(5);
    const pts: number[] = [];
    for (let i = 0; i < 70; i++) {
      const a = r() * Math.PI * 2;
      const b = Math.acos(2 * r() - 1);
      const d = 1.9 + r() * 0.6;
      pts.push(Math.sin(b) * Math.cos(a) * d, Math.cos(b) * d * 0.9, Math.sin(b) * Math.sin(a) * d * 0.6);
    }
    return new Float32Array(pts);
  }, []);
  const links = useMemo(() => {
    const out: number[] = [];
    for (let i = 0; i < nodes.length; i += 3)
      for (let j = i + 3; j < nodes.length; j += 3) {
        const d = Math.hypot(nodes[i] - nodes[j], nodes[i + 1] - nodes[j + 1], nodes[i + 2] - nodes[j + 2]);
        if (d < 0.75) out.push(nodes[i], nodes[i + 1], nodes[i + 2], nodes[j], nodes[j + 1], nodes[j + 2]);
      }
    return new Float32Array(out);
  }, [nodes]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const g = group.current;
    if (!g || !material.current) return;
    const speed = hovered ? 1.1 : 0.3;
    if (!reduce) g.rotation.y += dt * speed;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * 0.2, 3, dt);
    material.current.emissiveIntensity = THREE.MathUtils.damp(material.current.emissiveIntensity, hovered ? 0.55 : 0.12, 4, dt);
    const s = THREE.MathUtils.damp(g.scale.x, hovered ? 1.08 : 1, 4, dt);
    g.scale.setScalar(s);
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          ref={material}
          color="#fb7185"
          emissive="#f43f5e"
          emissiveIntensity={0.12}
          roughness={0.35}
          clearcoat={1}
          clearcoatRoughness={0.2}
          sheen={1}
          sheenColor="#fecdd3"
        />
      </mesh>
      <mesh geometry={geometry} scale={1.02}>
        <meshBasicMaterial color={PALETTE.sky} wireframe transparent opacity={0.08} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodes, 3]} />
        </bufferGeometry>
        <pointsMaterial color={PALETTE.sky} size={0.06} sizeAttenuation />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[links, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={PALETTE.sky} transparent opacity={0.35} />
      </lineSegments>
    </group>
  );
}

export default function StomachScene({ hovered, className }: { hovered: boolean; className?: string }) {
  return (
    <CanvasShell className={className} camera={{ position: [0, 0, 6.5], fov: 40 }}>
      <StudioLights />
      <Stomach hovered={hovered} />
    </CanvasShell>
  );
}
