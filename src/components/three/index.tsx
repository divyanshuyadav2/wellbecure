"use client";

// three.js is large (~1 MB). None of it is downloaded during the first page load:
// each scene's code is fetched only after the visitor's first interaction
// (mouse move, tap, wheel, key) and once the scene is near the screen.
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, type ComponentType, type ReactNode } from "react";
import type { Product } from "@/data/company";
import { useAfterFirstInteraction, useInView } from "@/lib/hooks";

const LazyBackground = dynamic(() => import("./BackgroundScene"), { ssr: false });
const LazyNetwork = dynamic(() => import("./NetworkScene"), { ssr: false });
const LazyStomach = dynamic(() => import("./StomachScene"), { ssr: false });
const LazyPack = dynamic(() => import("./PackViewer"), { ssr: false });

/** Wraps a scene so its code loads only after the first interaction and when near the screen. */
function gated<P extends { className?: string }>(Scene: ComponentType<P>, placeholder?: (props: P) => ReactNode) {
  function Gated(props: P) {
    const ref = useRef<HTMLDivElement>(null);
    const { seen } = useInView(ref, "300px");
    const started = useAfterFirstInteraction();
    return (
      <div ref={ref} className={props.className}>
        {started && seen ? <Scene {...props} className="absolute inset-0" /> : placeholder?.(props)}
      </div>
    );
  }
  return Gated;
}

/** Soft gradient first; the 3D background takes over after the first interaction. */
export function BackgroundScene() {
  const started = useAfterFirstInteraction();
  return started ? (
    <LazyBackground />
  ) : (
    <div aria-hidden="true" className="hero-fallback pointer-events-none fixed inset-0 -z-10" />
  );
}

export const NetworkScene = gated(LazyNetwork);
export const StomachScene = gated(LazyStomach);
export const PackViewer = gated(LazyPack, ({ product }: { product: Product }) => (
  <Image src={product.image} alt="" fill sizes="(min-width: 1024px) 600px, 90vw" className="object-contain p-10" />
));
