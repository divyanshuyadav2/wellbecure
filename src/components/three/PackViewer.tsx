"use client";

import { ContactShadows, OrbitControls, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Product } from "@/data/company";
import { useReducedMotion } from "@/lib/hooks";
import CanvasShell from "./CanvasShell";
import { StudioLights } from "./shared";

/** Back of the pack: name, salt and brand line, drawn on a 2D canvas. */
function backTexture(product: Product) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(1, "#e0f2fe");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = product.accent;
  ctx.fillRect(0, 0, 512, 18);
  ctx.fillRect(0, 494, 512, 18);
  ctx.fillStyle = "#0b2540";
  ctx.textAlign = "center";
  ctx.font = "bold 64px Segoe UI, Arial, sans-serif";
  ctx.fillText(product.name, 256, 220);
  ctx.font = "26px Segoe UI, Arial, sans-serif";
  ctx.fillStyle = "#475569";
  const words = product.salt.split(" ");
  let line = "";
  let y = 280;
  for (const w of words) {
    if (ctx.measureText(line + w).width > 430) {
      ctx.fillText(line.trim(), 256, y);
      line = "";
      y += 34;
    }
    line += w + " ";
  }
  ctx.fillText(line.trim(), 256, y);
  ctx.font = "bold 24px Segoe UI, Arial, sans-serif";
  ctx.fillStyle = "#0ea5e9";
  ctx.fillText("WELLBECURE PHARMACEUTICALS", 256, 450);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function Pack({ product }: { product: Product }) {
  const reduce = useReducedMotion();
  const front = useTexture(product.image, (t) => {
    const tex = Array.isArray(t) ? t[0] : t;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
  });
  const back = useMemo(() => backTexture(product), [product]);
  const group = useRef<THREE.Group>(null);

  const [w, h] = product.size;
  const aspect = w / h;
  const height = aspect > 1 ? 2.4 / aspect : 2.4;
  const width = height * aspect;
  const depth = product.pack === "box" ? Math.min(width, height) * 0.38 : 0.08;

  const materials = useMemo(() => {
    const side = new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.35, clearcoat: 0.6 });
    const edge = new THREE.MeshPhysicalMaterial({ color: product.accent, roughness: 0.3, clearcoat: 0.6 });
    const face = new THREE.MeshPhysicalMaterial({ map: front, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.15 });
    const rear = new THREE.MeshPhysicalMaterial({ map: back, roughness: 0.35, clearcoat: 0.5 });
    // order: +x, -x, +y, -y, +z (front), -z (back)
    return [side, side, edge, edge, face, rear];
  }, [front, back, product.accent]);

  useFrame((state) => {
    if (!group.current || reduce) return;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.08;
  });

  return (
    <group ref={group}>
      <mesh material={materials} castShadow>
        <boxGeometry args={[width, height, depth]} />
      </mesh>
    </group>
  );
}

export default function PackViewer({ product, className }: { product: Product; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <CanvasShell
      className={className}
      placeholder={
        // eslint-disable-next-line @next/next/no-img-element
        <img src={product.image} alt="" className="h-full w-full object-contain p-10" />
      }
      camera={{ position: [0, 0.3, 5.2], fov: 38 }}
      fallback={
        // eslint-disable-next-line @next/next/no-img-element
        <img src={product.image} alt="" className="h-full w-full object-contain p-6" />
      }
    >
      <StudioLights />
      <Suspense fallback={null}>
        <Pack product={product} />
      </Suspense>
      <ContactShadows position={[0, -1.5, 0]} opacity={0.35} scale={6} blur={2.6} far={3} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={!reduce}
        autoRotateSpeed={2.2}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(2 * Math.PI) / 3}
      />
    </CanvasShell>
  );
}
