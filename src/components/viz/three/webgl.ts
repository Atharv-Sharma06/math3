import { useSyncExternalStore } from "react";

let cached: boolean | null = null;

/** True when this browser can create a WebGL context (used to choose between the 3-D scene and the 2-D drawing). */
export function webglAvailable(): boolean {
  if (typeof document === "undefined") return false;
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement("canvas");
    cached = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    cached = false;
  }
  return cached;
}

const noopSubscribe = () => () => {};

/** null on the server and during hydration, then whether WebGL works. */
export function useWebgl(): boolean | null {
  return useSyncExternalStore<boolean | null>(noopSubscribe, webglAvailable, () => null);
}
