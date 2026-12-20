"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { Component, useRef, useState, type ReactNode } from "react";
import { useAfterFirstInteraction, useInView, useReducedMotion, useWebGL } from "@/lib/hooks";

class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

type Props = {
  children: ReactNode;
  className?: string;
  /** Shown when the browser has no WebGL or the scene fails. */
  fallback?: ReactNode;
  /** Shown until the canvas is created. */
  placeholder?: ReactNode;
  camera?: CanvasProps["camera"];
  /** Keep rendering while off screen (only for the fixed page background). */
  alwaysOn?: boolean;
};

/**
 * Every 3D scene on the site goes through this wrapper:
 * - it is created after the visitor's first interaction, and only once it is near the screen,
 * - it renders only while it is on screen (frameloop "never" otherwise),
 * - with reduced motion it draws a single still frame,
 * - without WebGL (or on error) it shows the fallback instead,
 * - the pixel ratio is clamped to [1, 1.5].
 */
export default function CanvasShell({
  children,
  className,
  fallback = null,
  placeholder = null,
  camera = { position: [0, 0, 8], fov: 40 },
  alwaysOn = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { inView, seen } = useInView(ref);
  const reduce = useReducedMotion();
  const webgl = useWebGL();
  const started = useAfterFirstInteraction();
  const [ready, setReady] = useState(false);
  // Create the WebGL canvas only after the first interaction and once it is near the screen.
  const mount = webgl && started && (alwaysOn || seen);

  const frameloop = reduce ? "demand" : alwaysOn || inView ? "always" : "never";

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {mount ? (
        <Boundary fallback={fallback}>
          <Canvas
            frameloop={frameloop}
            dpr={[1, 1.5]}
            camera={camera}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            onCreated={() => setReady(true)}
            style={{ opacity: ready ? 1 : 0, transition: "opacity 1s ease" }}
          >
            {children}
          </Canvas>
        </Boundary>
      ) : webgl ? (
        placeholder
      ) : (
        fallback
      )}
    </div>
  );
}
