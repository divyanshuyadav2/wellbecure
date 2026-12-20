"use client";

import { useCallback, useEffect, useState, useSyncExternalStore, type RefObject } from "react";

/** Live result of a CSS media query (false on the server). */
export function useMedia(query: string) {
  const subscribe = useCallback(
    (notify: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", notify);
      return () => list.removeEventListener("change", notify);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");
/** Phones and small tablets get the lighter 3D version. */
export const useCompact = () => useMedia("(max-width: 767px)");

/**
 * inView: the element is on screen now (with a margin so scenes start just before).
 * seen: it has been near the screen at least once (used to create canvases lazily).
 */
export function useInView(ref: RefObject<Element | null>, margin = "150px") {
  const [state, setState] = useState({ inView: false, seen: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) =>
        setState((s) => ({ inView: entry.isIntersecting, seen: s.seen || entry.isIntersecting })),
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return state;
}

/**
 * Becomes true on the visitor's first interaction (mouse move, scroll, touch, key).
 * Heavy 3D work waits for this so it never competes with the first page load.
 * Shared by every caller: once one interaction happened, all scenes may start.
 */
let interacted = false;
const interactionListeners = new Set<() => void>();
// No "scroll": browsers fire it on their own during load (scroll restoration).
const INTERACTION_EVENTS = ["pointermove", "pointerdown", "wheel", "touchstart", "keydown"] as const;

function onFirstInteraction() {
  interacted = true;
  INTERACTION_EVENTS.forEach((e) => window.removeEventListener(e, onFirstInteraction));
  interactionListeners.forEach((notify) => notify());
}

function subscribeInteraction(notify: () => void) {
  if (!interacted && interactionListeners.size === 0) {
    INTERACTION_EVENTS.forEach((e) => window.addEventListener(e, onFirstInteraction, { passive: true }));
  }
  interactionListeners.add(notify);
  return () => {
    interactionListeners.delete(notify);
  };
}

export const useAfterFirstInteraction = () =>
  useSyncExternalStore(subscribeInteraction, () => interacted, () => false);

let webgl: boolean | undefined;
function hasWebGL() {
  if (webgl === undefined) {
    try {
      const canvas = document.createElement("canvas");
      webgl = !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      webgl = false;
    }
  }
  return webgl;
}
const noSubscribe = () => () => {};
export const useWebGL = () => useSyncExternalStore(noSubscribe, hasWebGL, () => false);
