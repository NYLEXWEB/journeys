"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

const emptySubscribe = () => () => {};

/**
 * Defers reduced-motion branching until after client mount so SSR markup
 * always matches initial hydration even when prefers-reduced-motion is set.
 */
export function useHydratedReducedMotion(): boolean {
  const reducedMotion = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return mounted && Boolean(reducedMotion);
}
